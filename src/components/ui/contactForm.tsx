"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { sendContactForm } from "@/app/lib/api";

interface FormValues {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
}

const initValues: FormValues = {
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
};

interface State {
    isLoading: boolean;
    error: string;
    values: FormValues;
}

const initState: State = {
    isLoading: false,
    error: "",
    values: initValues,
};

export default function ContactForm() {
    const [state, setState] = useState<State>(initState);
    const [touched, setTouched] = useState<FormValues>({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });

    const { values, isLoading, error } = state;

    const onBlur = ({
        target,
    }: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setTouched((prev) => ({ ...prev, [target.name]: true }));

    const handleChange = ({
        target,
    }: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setState((prev) => ({
            ...prev,
            values: {
                ...prev.values,
                [target.name]: target.value,
            },
        }));

    const onSubmit = async () => {
        setState((prev) => ({
            ...prev,
            isLoading: true,
            error: "", // Clear previous errors
        }));
        try {
            await sendContactForm(values);
            // Clear form on success
            setTouched({
                name: "",
                email: "",
                phone: "",
                subject: "",
                message: "",
            });
            setState(initState);
        } catch (error: any) {
            setState((prev) => ({
                ...prev,
                isLoading: false,
                error: error.message,
            }));
        }
    };

    return (
        <div className="max-w-450px p-6 rounded-xl bg-white">
            {error && <p className="text-red-500 mb-4">{error}</p>}
            {/* <h1>CONTACT FORM </h1> */}
            {/* Name */}
            <div className="mb-5">
                <label htmlFor="name" className="block mb-2 text-customYellow">
                    Name
                </label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    className={`border ${touched.name && !values.name
                        ? "border-red-300"
                        : "border-customYellow"
                        } px-4 py-2 rounded w-full transition duration-300`}
                    value={values.name}
                    onChange={handleChange}
                    onBlur={onBlur}
                />
                {touched.name && !values.name && (
                    <p className="text-red-500 mt-1">Required</p>
                )}
            </div>

            {/* Email */}
            <div className="mb-5">
                <label htmlFor="email" className="block mb-2 text-customYellow">
                    Email
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    className={`border ${touched.email && !values.email
                        ? "border-red-300"
                        : "border-customYellow"
                        } px-4 py-2 rounded w-full transition duration-300`}
                    value={values.email}
                    onChange={handleChange}
                    onBlur={onBlur}
                />
                {touched.email && !values.email && (
                    <p className="text-red-500 mt-1">Required</p>
                )}
            </div>

            {/* Phone */}
            <div className="mb-5">
                <label htmlFor="phone" className="block mb-2 text-customYellow">
                    Phone Number
                </label>
                <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className={`border ${touched.phone && !values.phone
                        ? "border-red-300"
                        : "border-customYellow"
                        } px-4 py-2 rounded w-full transition duration-300`}
                    value={values.phone}
                    onChange={handleChange}
                    onBlur={onBlur}
                    placeholder="+1234567890"
                />
                {touched.phone && !values.phone && (
                    <p className="text-red-500 mt-1">Required</p>
                )}
            </div>

            {/* Subject */}
            <div className="mb-5">
                <label htmlFor="subject" className="block mb-2 text-customYellow">
                    Subject
                </label>
                <input
                    type="text"
                    id="subject"
                    name="subject"
                    className={`border ${touched.subject && !values.subject
                        ? "border-red-300"
                        : "border-customYellow"
                        } px-4 py-2 rounded w-full transition duration-300`}
                    value={values.subject}
                    onChange={handleChange}
                    onBlur={onBlur}
                />
                {touched.subject && !values.subject && (
                    <p className="text-red-500 mt-1">Required</p>
                )}
            </div>

            {/* Message */}
            <div className="mb-5">
                <p className="block mb-2 text-customYellow">
                    Message
                </p>
                <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className={`border ${touched.message && !values.message
                        ? "border-red-300"
                        : "border-customYellow"
                        } px-4 py-2 rounded w-full transition duration-300`}
                    value={values.message}
                    onChange={handleChange}
                    onBlur={onBlur}
                />
                {touched.message && !values.message && (
                    <p className="text-red-500 mt-1">Required</p>
                )}
            </div>

            {/* Submit Button */}
            <div
                className={`border ${isLoading
                    ? "bg-blue-600 text-white cursor-wait"
                    : "bg-customYellow hover:bg-blue-500 text-white flex justify-center cursor-pointer"
                    } px-4 py-2 rounded transition duration-300`}
            >
                <button
                    disabled={
                        isLoading ||
                        !values.name ||
                        !values.email ||
                        !values.phone ||
                        !values.subject ||
                        !values.message
                    }
                    onClick={onSubmit}
                >
                    {isLoading ? "Sending..." : "Submit"}
                </button>
            </div>
        </div>
    );
}
