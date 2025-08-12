import "./globals.css";

export const metadata = {
    title: "Wiki Tech",
    description: "Material de consulta sobre frontend - frameworks",
    icons: {
        icon: "/icons/favicon.ico",
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="pt-BR">
            <body>{children}</body>
        </html>
    );
}