import { cookies as getCookies } from "next/headers";

interface Props {
    prefix: string;
    value: string;
}

export const generateAuthCookie = async ({
    prefix,
    value,
}:Props) => {
    const cookies = await getCookies();
    cookies.set({
        name: `${prefix}-token`,
        value: value,
        httpOnly: true,
        path: "/",
        sameSite: "none", 
        // this enables the cookie auth on localhost
        // but it will not work with subdomains turned on
        // in production, so we only use it in development
        ...(process.env.NODE_ENV !== "development" && {
        domain: process.env.NEXT_PUBLIC_ROOT_DOMAN,
        secure: true,
        }),
    });
};