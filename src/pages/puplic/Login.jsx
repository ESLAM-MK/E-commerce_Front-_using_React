import React, { useEffect, useState } from 'react';
import { Mail, RectangleEllipsis } from 'lucide-react';
import {zodResolver} from "@hookform/resolvers/zod";
import { useForm } from 'react-hook-form';
import {useTranslation} from "react-i18next"
import { loginSchema } from '../../validators/loginValidators.js';
import {useDispatch} from "react-redux"
import { Link, useNavigate } from 'react-router-dom';
import { loginAction } from '../../redux/slices/authSlice.js';
import Swal from 'sweetalert2';
const GoogleIcon = () => (
<svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
<path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
<path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/>
<path d="M3.964 10.707A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.707V4.961H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.039l3.007-2.332z" fill="#FBBC05"/>
<path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.961L3.964 7.293C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
</svg>
);
const Login = () => {
    const [isLoaded, setIsLoaded] = useState(false)
    const { t, i18n } = useTranslation()
    const {register , handleSubmit ,formState:{errors}} = useForm({
            resolver:zodResolver(loginSchema) , mode:"onTouched"
    })
    useEffect(() => {
        setIsLoaded(true);
    }, [])
    const dispatch =useDispatch()
    const navigate = useNavigate()
        const currentDir = i18n.language ==="ar"?"rtl":"ltr";
    const onSubmit =async(data)=>{
      const result =await dispatch(loginAction(data))
      if(loginAction.fulfilled.match(result)){
        Swal.fire({
                        icon: "success",
                        title: `${t("validation.loggedin")}`,
                        color:"green",
                        showConfirmButton:false,
                        timer:1500
                         });
                    navigate("/market-place");
                }
                console.log(data)
                  if (loginAction.rejected.match(result)) {
                Swal.fire({
                    icon: "error",
                    title: `${t("validation.invalEmailPass")}`,
                    showConfirmButton:false,
                        timer:1500
                });
                return;
      }
    }
    return (
        <div className="bg-[#F1F5F9] flex justify-center items-center min-h-screen p-4" dir={currentDir}>
            <div className="grid grid-cols-1 md:grid-cols-2 bg-white rounded-3xl shadow-2xl w-full max-w-4xl min-h-[550px] overflow-hidden">
                
                <div 
                    className={`bg-[url('/cameraLogin.jpg')] bg-cover bg-center bg-no-repeat w-full relative flex flex-col justify-between p-6 md:p-10 text-white min-h-[300px] md:min-h-full transition-all duration-1000 ease-in-out order-1 ${
                        isLoaded ? 'translate-x-0 opacity-100 md:order-1' : 'translate-x-full opacity-0 md:order-2'
                    }`}
                >
                    <div className="absolute inset-0 bg-slate-900/60"></div>
                    
                    <div className="relative z-10">
                        <span className="bg-blue-500/80 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm">
                            Smart X Company
                        </span>
                    </div>

                    <div className="relative z-10 my-auto py-6">
                        <h1 
                            className={`text-2xl md:text-4xl font-extrabold mb-3 leading-tight transition-all duration-1000 delay-300 ${
                                isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                            }`}
                        >
                            Protect What Matters Most
                        </h1>
                        <p 
                            className={`text-slate-200 text-sm md:text-base max-w-sm leading-relaxed transition-all duration-1000 delay-500 ${
                                isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                            }`}
                        >
                            Next-gen CCTV, smart locks, and premium sound systems designed for ultimate home safety.
                        </p>
                    </div>

                    <div className="relative z-10 flex items-center gap-2 text-xs text-slate-300">
                        <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                        <span>Next-Gen Home Protection</span>
                    </div>
                </div>

                <div 
                    className={`flex items-center justify-center p-6 md:p-10 flex-col transition-all duration-1000 ease-out order-2 ${
                        isLoaded ? 'translate-x-0 opacity-100 md:order-2' : '-translate-x-full opacity-0 md:order-1'
                    }`}
                >
                    <div className="w-full max-w-sm flex flex-col items-center">
                        <div 
                            className={`w-44 h-14 bg-[#81befb63] flex justify-center items-center rounded-2xl shadow-sm mb-6 transition-all duration-1000 delay-200 ${
                                isLoaded ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
                            }`}
                        >
                            <div className="bg-white h-9 w-40 flex justify-center items-center text-blue-600 text-base rounded-xl shadow-md font-bold animate-bounce">
                                {t("login.title")}
                            </div>
                        </div>

                        <div 
                            className={`w-full border-2 border-[#F1F5F9] p-6 rounded-2xl shadow-sm bg-white transition-all duration-1000 delay-300 ${
                                isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                            }`}
                        >
                            <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
                                <div className="flex flex-col gap-1">
                                    <label className="font-bold text-sm text-slate-700">
                                        {t("login.email")} <span className="text-red-600">*</span>
                                    </label>
                                    <div className="relative flex items-center">
                                        <Mail className={`text-blue-500 absolute w-5 h-5  ${currentDir ==="ltr" ?`left-3 `: `right-3`}`}/>
                                        <input 
                                            type="email" 
                                            className={`w-full border-2 rounded-xl border-gray-300 focus:border-blue-500 h-11 ${currentDir ==="ltr" ?`pl-10 pr-3 `: `pr-10 pl-3`} text-sm outline-none transition-colors`} 
                                            required 
                                            placeholder="name@gmail.com"
                                            {...register("email")}
                                        />
                                    </div>
                                        {errors.email && <p className='text-red-500'>{t(`validation.${errors.email.message}`)}</p>}
                                </div>

                                <div className="flex flex-col gap-1">
                                    <label className="font-bold text-sm text-slate-700">
                                        {t("login.password")} <span className="text-red-600">*</span>
                                    </label>
                                    <div className="relative flex items-center">
                                        <RectangleEllipsis className={`text-blue-500 absolute w-5 h-5  ${currentDir ==="ltr" ?`left-3 `: `right-3`}`} />
                                        <input 
                                            type="password" 
                                            {...register("password")}
                                            className={`w-full border-2 rounded-xl border-gray-300 focus:border-blue-500 h-11 ${currentDir ==="ltr" ?`pl-10 pr-3 `: `pr-10 pl-3`} text-sm outline-none transition-colors`} 
                                            required 
                                            placeholder="••••••••"
                                        />
                                    </div>
                                             {errors.password && <p  className='text-red-500'>{t(`validation.${errors.password.message}`)}</p>}
                                </div>

                                <div className="flex justify-end">
                                    <Link to={"/forget-password"}> 
                                    <label className="font-bold text-xs text-blue-500 hover:text-blue-700 cursor-pointer transition-colors">
                                    { t(`login.forget_password`)}
                                    </label>
                                    </Link>
                                </div>

                                <button 
                                    type="submit"
                                    className="w-full text-center text-lg bg-blue-500 rounded-xl cursor-pointer h-11 font-bold text-white hover:scale-[1.02] hover:bg-blue-600 active:scale-95 transition-all duration-300 shadow-md"
                                >
                                    {t("login.button")}
                                </button>
                            </form>

                            <button 
                                type="button"
                                className="w-full text-center text-sm bg-white rounded-xl cursor-pointer h-11 mt-4 shadow-sm text-slate-700 font-bold hover:scale-[1.02] active:scale-95 hover:bg-gray-50 border border-slate-200 transition-all duration-300 flex items-center justify-center gap-2"
                            >
                                <GoogleIcon/>
                               {t("login.sign_in")}
                            </button>
                        </div>

                        <label 
                            className={`mt-6 text-sm text-slate-600 transition-all duration-1000 delay-500 ${
                                isLoaded ? 'opacity-100' : 'opacity-0'
                            }`}
                        >
                            {t("login.don't")}
                            <span className="text-blue-600 ml-1 cursor-pointer font-bold hover:underline">
                                {t("login.Register")}
                            </span>
                        </label>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Login;