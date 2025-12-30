import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import AuthLayout from '@/layouts/auth-layout';
import { Head, useForm } from '@inertiajs/react'; // Changed Form to useForm

export default function Login({ status, canRegister }) {
    // 1. Initialize the standard Inertia form hook
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
        guest_cart: localStorage.getItem('cart'), // Send the guest cart to your AuthController!
    });

    // 2. Handle form submission
    const submit = (e) => {
        e.preventDefault();
        post('/login', {
            onFinish: () => reset('password'),
        });
    };

    return (
        <AuthLayout
            title="Log in to your account"
            description="Enter your email and password below to log in"
        >
            <Head title="Log in" />

            <form onSubmit={submit} className="flex flex-col gap-6">
                <div className="grid gap-6">
                    <div>
                        <Label htmlFor="email">Email</Label>
                        <Input 
                            id="email"
                            name="email" 
                            type="email" 
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            required 
                        />
                        <InputError message={errors.email} />
                    </div>

                    <div>
                        <div className="flex items-center justify-between">
                            <Label htmlFor="password">Password</Label>
                        </div>
                        <Input 
                            id="password"
                            name="password" 
                            type="password" 
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            required 
                        />
                        <InputError message={errors.password} />
                    </div>

                    <div className="flex items-center gap-2">
                        <Checkbox 
                            id="remember"
                            name="remember" 
                            checked={data.remember}
                            onCheckedChange={(checked) => setData('remember', checked)}
                        />
                        <Label htmlFor="remember">Remember me</Label>
                    </div>

                    <Button type="submit" disabled={processing}>
                        {processing && <Spinner className="mr-2" />}
                        Log in
                    </Button>
                </div>

                {canRegister && (
                    <p className="text-center text-sm">
                        Don’t have an account? <TextLink href="/register">Sign up</TextLink>
                    </p>
                )}
            </form>

            {status && <p className="text-center text-green-600 mt-4">{status}</p>}
        </AuthLayout>
    );
}