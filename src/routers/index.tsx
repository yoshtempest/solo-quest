import { useReminderCheck } from "@/hooks/useDailyReminder";
import ROUTES from "@/core/constants/routes";
import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import LoginPage from "@/pages/auth/login";
import RegisterPage from "@/pages/auth/register";
import ForgotPasswordPage from "@/pages/auth/forgot";
import ResetPasswordPage from "@/pages/auth/reset";
import HomePage from "@/pages/home";
import BossPage from "@/pages/boss";
import CampaignPage from "@/pages/campaign";
import CampaignBattlePage from "@/pages/campaign/battle";
import TowerPage from "@/pages/tower";
import EventPage from "@/pages/event";
import InventoryPage from "@/pages/inventory";
import ShopPage from "@/pages/shop";
import FriendsPage from "@/pages/friends";
import HistoryPage from "@/pages/history";
import ConquersPage from "@/pages/conquers";
import ProfilePage from "@/pages/profile";
import DailyPage from "@/pages/missions/daily";
import WeeklyPage from "@/pages/missions/weekly";

export default function AllRoutes() {
    const { pathname } = useLocation();
    useReminderCheck();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <Routes>
            <Route path={ROUTES.auth.login} element={<LoginPage />} />
            <Route path={ROUTES.auth.register} element={<RegisterPage />} />
            <Route path={ROUTES.auth.forgot} element={<ForgotPasswordPage />} />
            <Route path={ROUTES.auth.reset} element={<ResetPasswordPage />} />
            <Route path={ROUTES.home} element={<HomePage />} />
            <Route path={ROUTES.boss} element={<BossPage />} />
            <Route path={ROUTES.campaign} element={<CampaignPage />} />
            <Route path={`${ROUTES.campaign}/:battle`} element={<CampaignBattlePage />} />
            <Route path={ROUTES.tower} element={<TowerPage />} />
            <Route path={ROUTES.event} element={<EventPage />} />
            <Route path={ROUTES.inventory} element={<InventoryPage />} />
            <Route path={ROUTES.shop} element={<ShopPage />} />
            <Route path={ROUTES.friends} element={<FriendsPage />} />
            <Route path={ROUTES.history} element={<HistoryPage />} />
            <Route path={ROUTES.conquers} element={<ConquersPage />} />
            <Route path={ROUTES.profile} element={<ProfilePage />} />
            <Route path={ROUTES.missions.daily} element={<DailyPage />} />
            <Route path={ROUTES.missions.weekly} element={<WeeklyPage />} />
        </Routes>
    )
}