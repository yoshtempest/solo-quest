import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom';
import AllRoutes from "@/routers";
import '@/globals.css'
import Header from "@/components/Header";
import ProgressSync from "@/components/ProgressSync";
import UpdateNotice from '@/components/UpdateNotice';
import TabBar from '@/components/TabBar';
import { PlayerProgressionProvider } from '@/contexts/PlayerProgression'
import { UserProvider } from "@/contexts/User";
import { BossProgressionProvider } from '@/contexts/BossProgression';
import { CampaignProvider } from '@/contexts/Campaign';
import { AchievementsProvider } from '@/contexts/Achievements';
import { PopupProvider } from '@/contexts/Popup';
import { ThemeProvider } from '@/contexts/ThemeContext';

createRoot(document.getElementById('root')!).render(
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <ThemeProvider>
      <PopupProvider>
      <PlayerProgressionProvider>
        <BossProgressionProvider>
          <CampaignProvider>
            <AchievementsProvider>
              <UserProvider>
                <Header />
                <TabBar />
                <AllRoutes />
                <ProgressSync />
                <UpdateNotice />
              </UserProvider>
            </AchievementsProvider>
          </CampaignProvider>
        </BossProgressionProvider>
      </PlayerProgressionProvider>
      </PopupProvider>
    </ThemeProvider>
  </BrowserRouter>
)
