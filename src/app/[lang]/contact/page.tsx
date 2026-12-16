"use client"

import { useTitle } from "@/hook/useTitle";

import '@/styles/pages/Contact.css'
import React, { useState } from "react";
import emails from '@emailjs/browser';
import NextLink from "@/components/common/NextLink";
import {useTranslation} from "react-i18next";
import {FaExternalLinkAlt} from "react-icons/fa";

export default function Page() {
    const { t } = useTranslation();

    useTitle(`${t("contact.page-title")} | Loïs Alirol`);

    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault();
        setErrorMessage(null);

        const lastSent = localStorage.getItem("5GDBhf63Bdfhey63Gfhst9Y27RKslfbzg53hfj?/jfye.urfn");
        const now = Date.now();

        if (lastSent && now - Number(lastSent) < 86400000) {
            setErrorMessage(t("contact.wait-before-message"));
            return;
        }

        setStatus('sending');

        try {
            await emails.send(
                'service_32att7n',
                'template_9d4fk6r',
                {
                    from_name: formData.name,
                    from_email: formData.email,
                    message: formData.message,
                },
                'PNSOWKX7PAEfELwwa'
            );

            localStorage.setItem("5GDBhf63Bdfhey63Gfhst9Y27RKslfbzg53hfj?/jfye.urfn", now.toString());
            setStatus('success');
            setFormData({ name: '', email: '', message: '' });
        } catch (error) {
            console.error(error);
            setStatus('idle');
            setErrorMessage("Something went wrong. Please try again later.");
        }
    };

    return (
        <>
            <main className="contact-page">
                <h1 className="contact-title">{t("contact.title")}</h1>
                <p className="contact-description">{t("contact.description")}</p>

                <h3 className="section-header">{t("contact.form-header")}</h3>
                <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="input-group">
                        <input
                            type="text"
                            name="name"
                            placeholder={t("contact.name-placeholder")}
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="input-group">
                        <input
                            type="email"
                            name="email"
                            placeholder={t("contact.email-placeholder")}
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="input-group">
                        <textarea
                            name="message"
                            placeholder={t("contact.message-placeholder")}
                            rows={6}
                            value={formData.message}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {errorMessage && (
                        <div className="error-message">
                            <span className="error-icon">!</span>
                            {errorMessage}
                        </div>
                    )}

                    <button type="submit" className={`submit-btn ${status}`}>
                        {status === 'sending' ? t("contact.sending")
                            : status === 'success' ? t("contact.sent")
                                : t("contact.submit")}
                    </button>
                </form>

                <div className="separator">
                    <span>OU</span>
                </div>

                <div className="contact-direct">
                    <span className="label">
                        Vous pouvez également me contacter par email :
                    </span>

                    <a href="mailto:contact@loisalirol.com" className="email-link">
                        <span className="email-marker">contact@loisalirol.com</span>
                        <FaExternalLinkAlt />
                    </a>
                </div>
            </main>

            <NextLink pathname="/" labelKey="contact.next-button"/>
        </>
    );
};
