import { Link } from "react-router-dom";
import { logo } from "@/assets";
import { Checkbox, Input, Label } from "@/components/common/Input";

function ResetPassword() {
  return (
    <div className="flex items-center bg-color4 dark:bg-black/20 justify-center h-screen ">
      <div className="  rounded-lg w-96 bg-white dark:bg-black p-6">
        <img src={logo} alt="" srcSet="" className=" h-10 w-10 rounded-md" />
        <div className=" py-6">
          <h2 className="text-2xl font-bold mb-1 ">Welcome Back!</h2>
          <h3 className=" text-sm">Enter you email and password to continue</h3>
        </div>
        <form>
          <div className="mb-4">
            <Label htmlFor="email">Current Password</Label>
            <Input
              type="password"
              name="currentPassword"
              placeholder="Current Password"
            />
          </div>

          <div className="mb-4">
            <Label htmlFor="email">New Password</Label>
            <Input
              type="password"
              name="newPassword"
              placeholder="New Password"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-color1 text-white py-2 rounded "
          >
            {" "}
            Update Password{" "}
          </button>

          <p className="text-sm text-center mt-4">
            Forgot your password?{" "}
            <Link to="" className="text-color6 font-semibold hover:underline">
              Reset Password
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default ResetPassword;
