import React, { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";

const Signup = () => {
  const [showPassword, setShowPassword] = useState();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: ""
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const submitHandler = async(e) => {
    console.log(formData);
    e.preventDefault();
    try {
      setLoading(true);
      const res = await axios.post(`http://localhost:8000/api/v1/user/register`, formData, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      if(res.data.success){
        setLoading(false);
        navigate('/verify');
        toast.success(res.data.message);

      }
    } catch (error) {
      setLoading(false);
      console.log(error)
      toast.error(error.response.data.message);
    }
  }



  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Create your account</CardTitle>
          <CardDescription>
            Enter your given details below to create your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    name="firstName"
                    type="text"
                    placeholder="Jhon"
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    name="lastName"
                    type="text"
                    placeholder="Nolan"
                    required
                    value={formData.lastName}
                    onChange={handleChange}
                  />
                </div>

              </div>
              <div className="grid gap-5">
                <div className="flex flex-col gap-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
                <div className="flex flex-col gap-y-2 relative">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    name="password"
                    type={ showPassword ? 'text' : 'password' }
                    placeholder="Enter your password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                  />
                  {
                    showPassword ?
                    <EyeOff className="w-5 h-5 text-gray-700 absolute right-4 bottom-1" onClick={() => setShowPassword(false)}/> :
                    <Eye className="w-5 h-5 text-gray-700 absolute right-4 bottom-1" onClick={() => setShowPassword(true)} />
                  }
                </div>
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button type="submit" className="w-full bg-orange-500 text-white cursor-pointer
            hover:bg-orange-600"
            onClick={submitHandler}>
              {
                loading ?
                <Loader2 className="w-4 h-4 animate-spin mr-2" /> :
                'Sign Up'
              }
          </Button>
          <p className="text-gray-700 text-sm">
            Already have an account ?
            <Link to={'/login'} className="hover:underline cursor-pointer text-orange-500"> Login</Link>
          </p>
          {/* <Button variant="outline" className="w-full">
            Login with Google
          </Button> */}
        </CardFooter>
      </Card>
    </div>
  );
};

export default Signup;
