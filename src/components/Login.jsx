import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { login } from "../features/user/userSlice";

export default function Login() {
  const { register, handleSubmit } = useForm();
  const dispatch = useDispatch();

  const onSubmit = (data) => {
    dispatch(login(data));
  };

  return (
    <div>
      <h3>Login</h3>

      <input placeholder="Email" {...register("email")} />
      <input type="password" placeholder="Password" {...register("password")} />

      <button type="button" onClick={handleSubmit(onSubmit)}>
        Login
      </button>
    </div>
  );
}
