import LoginForm from "./LoginForm";

export default async function Login() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-secondary-foreground px-5 md:px-0">
      <LoginForm />
    </div>
  );
}
