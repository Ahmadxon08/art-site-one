import HeaderPage from "@/components/header/HeaderPage";
import FooterPage from "@/components/footer/FooterPage";
import AuthGuard from "@/components/AuthGuard";
import ProfileModal from "@/components/user/Profile";

export default function MainLayout({ children }) {
  return (
    <>
      <AuthGuard>
        <HeaderPage />
        <main>{children}</main>
        <ProfileModal />
        <FooterPage />
      </AuthGuard>
    </>
  );
}
