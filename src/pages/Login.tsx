import axios from "axios";
import { useContext, useState } from "react";
import { ShopContext } from "./../context/ShopContext";
import { toast } from "react-toastify";
import cookie from "js-cookie"
function Login() {
  const [currentState, setCurrentState] = useState("Log In");
  const { backendUrl, navigate, setToken } = useContext(ShopContext);
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        `${backendUrl}/api/user/${
          currentState === "Sign Up" ? "register" : "login"
        }`,
        data
      );
      console.log(response);
      if (response.data.success) {
        cookie.set("token",response.data.token)
        setToken(response.data.token);
        toast.success(currentState === "Sign Up" ? "Create Account Successfuly" : "login success");
        navigate("/")
      }
    } catch (error: unknown) {
      // Vérifiez si l'erreur est une AxiosError
      if (axios.isAxiosError(error)) {
        if (error.response) {
          toast.error(error.response.data.message || "Something went wrong.");
        } else if (error.request) {
          toast.error("No response received from the server.");
        } else {
          toast.error(error.message || "An error occurred.");
        }
      } else {
        // Si ce n'est pas une AxiosError, gérez le cas générique
        toast.error("An unknown error occurred.");
      }
    }
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800"
    >
      <div className="inline-flex items-center gap-2 mb-2 mt-10">
        <p className="prata-regular text-3xl">{currentState}</p>
        <hr className="border-none h-[1.5px] w-8 bg-gray-800" />
      </div>
      {currentState !== "Log In" && (
        <input
          onChange={handleChange}
          type="text"
          placeholder="Name"
          name="name"
          value={data.name}
          id=""
          className="w-full px-3 py-2 border border-gray-800 outline-none"
          required
        />
      )}
      <input
        onChange={handleChange}
        type="email"
        placeholder="Email"
        name="email"
        value={data.email}
        id=""
        className="w-full px-3 py-2 border border-gray-800 outline-none"
        required
      />
      <input
        onChange={handleChange}
        type="password"
        placeholder="Password"
        name="password"
        value={data.password}
        id=""
        className="w-full px-3 py-2 border border-gray-800 outline-none"
        required
      />
      <div className="w-full flex justify-between text-sm mt-[-8px]">
        <p className="cursor-pointer">Forget Your Password</p>
        {currentState === "Log In" ? (
          <p
            onClick={() => setCurrentState("Sign Up")}
            className="cursor-pointer"
          >
            Create Account
          </p>
        ) : (
          <p
            onClick={() => setCurrentState("Log In")}
            className="cursor-pointer"
          >
            Login Here
          </p>
        )}
      </div>
      <button className="bg-black text-white font-light px-8 py-2 mt-4">
        {currentState}
      </button>
    </form>
  );
}

export default Login;
