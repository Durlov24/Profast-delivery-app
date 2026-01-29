import { useForm } from 'react-hook-form';

const Register = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const onSubmit = data => {
        console.log(data)
    }
    return (

        <form onSubmit={handleSubmit(onSubmit)} >
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <div className="card-body">
                    <h1 className="text-5xl font-bold">Create An Account!</h1>
                    <fieldset className="fieldset">
                        <label className="label">Enter Your Full Name</label>
                        <input type="text" className="input" {...register('Enter Your Full Name')} placeholder="Enter Your Full Name" />
                        <label className="label">Email</label>
                        <input type="email" className="input" {...register('email' , { required: true})} placeholder="Email" />
                        {
                            errors.password?.type === "required" && (
                                <p className="text-red-500">Email is required</p>
                            )}
                        <label className="label">Password</label>
                        <input type="password" className="input" {...register('password', { required: true, minLength: 6 })} placeholder="Password" />
                        {
                            errors.password?.type === "required" && (
                                <p className="text-red-500">Password is required</p>
                            )}
                        {
                            errors.password?.type === "minLength" && (
                                <p className="text-red-500">Password must be 6 character or more</p>
                            )}
                        <div><a className="link link-hover">Forgot password?</a></div>
                        <button className="btn btn-neutral mt-4">Login</button>
                    </fieldset>
                </div>
            </div>

        </form>

    );
};

export default Register;