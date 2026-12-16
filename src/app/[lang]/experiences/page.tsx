"use client"

import {useTranslation} from "react-i18next";
import {useTitle} from "@/hook/useTitle";

import "@/styles/pages/Experiences.css"

export default function Page() {
    const { t } = useTranslation();

    useTitle(`${t("experiences.page-title")} | Loïs Alirol`);

    return (
        <>
            <main className="experiences-page">
                <p>Dommage, y&#39;a encore rien ici... Hésitez pas à me contacter si vous voulez participer à la construction de cette page :)</p>
            </main>
        </>
    )
}