import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { forgetSchema } from '../../validators/forgetValid.js';
import Swal from 'sweetalert2';
import apiFetch from '../../usage/fetch.js';

const ForgetPassword = () => {
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    const currentDir = i18n.language === 'ar' ? 'rtl' : 'ltr';

    const { register, handleSubmit, formState: { errors } } = useForm({ 
        resolver: zodResolver(forgetSchema), 
        mode: "onTouched" 
    });

    const onSubmit = async (data) => {
        try {
            const response = await apiFetch(`/api/v1/auth/forget-password`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(data)
                }
            );
            // console.log(data)
            const resData = await response.json();

            if (!response.ok) {
                Swal.fire({
                    icon: "error",
                    title: `${t("validation.invalEmail")}`,
                    showConfirmButton: false,
                    timer: 1500
                });
                return;
            }

            Swal.fire({
                icon: "success",
                title:  `${t("validation.sent")}`,
                color: "blue",
                showConfirmButton: false,
                timer: 1500
            });
            navigate("/otp");
            
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: `${t("validation.network")}`,
                showConfirmButton: true
            });
        }
    }

    return (
        <div dir={currentDir} className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-950 px-4">
            <div className="w-full max-w-md rounded-2xl bg-white dark:bg-gray-900 p-8 shadow-xl">

                <div className="mb-6 text-center">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                        {t('forgetPassword.title')}
                    </h2>
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                        {t('forgetPassword.subtitle')}
                    </p>
                </div>

                <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                            {t('forgetPassword.emailLabel')}
                        </label>

                        <div className="relative">
                            <div className={`pointer-events-none absolute inset-y-0 flex items-center ${currentDir === 'rtl' ? 'right-0 pr-3' : 'left-0 pl-3'}`}>
                                <svg className="h-5 w-5 text-gray-400 dark:text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                                </svg>
                            </div>

                            <input
                                {...register("email")}
                                type="email"
                                id="email"
                                name="email"
                                required
                                className={`block w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 py-2.5 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-200 focus:border-blue-500 focus:bg-white dark:focus:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${currentDir === 'rtl' ? 'pr-10 pl-3' : 'pl-10 pr-3'}`} 
                                placeholder={t('forgetPassword.placeholder')} 
                            />
                        </div>
                        {errors.email && (
                            <p className="text-red-500 text-xs mt-1">
                                {t(`validation.${errors.email.message}`)}
                            </p>
                        )}
                    </div>

                    <button type="submit" className="w-full rounded-lg bg-blue-600 px-5 py-2.5 text-center text-sm font-medium text-white transition-all cursor-pointer duration-200 hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 active:scale-[0.98]">
                        {t('forgetPassword.submitBtn')}
                    </button>
                </form>

            </div>
        </div>
    );
}
export default ForgetPassword;
