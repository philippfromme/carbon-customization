import { MouseEvent, ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Header,
  HeaderContainer,
  HeaderName,
  HeaderNavigation,
  HeaderMenuItem,
  HeaderGlobalBar,
  HeaderGlobalAction,
  SkipToContent,
  SideNav,
  SideNavItems,
  SideNavLink,
  Content,
  Theme,
} from '@carbon/react';
import {
  Notification,
  UserAvatar,
  Search,
  Dashboard as DashboardIcon,
  FlowData,
  TaskComplete,
  ColorPalette,
  Application,
} from '@carbon/icons-react';

interface ShellProps {
  children: ReactNode;
}

export default function Shell({ children }: ShellProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const handleNav = (path: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <HeaderContainer
      render={() => (
        <>
          <Theme theme="g100">
            <Header aria-label="Camunda Console">
              <SkipToContent />
              <HeaderName prefix="Camunda" onClick={() => navigate('/')}>
                Console
              </HeaderName>
              <HeaderNavigation aria-label="Primary">
                <HeaderMenuItem
                  isActive={isActive('/processes')}
                  onClick={() => navigate('/processes')}
                >
                  Processes
                </HeaderMenuItem>
                <HeaderMenuItem
                  isActive={isActive('/tasks')}
                  onClick={() => navigate('/tasks')}
                >
                  Tasks
                </HeaderMenuItem>
                <HeaderMenuItem
                  isActive={isActive('/components')}
                  onClick={() => navigate('/components')}
                >
                  Components
                </HeaderMenuItem>
                <HeaderMenuItem
                  isActive={isActive('/custom')}
                  onClick={() => navigate('/custom')}
                >
                  Custom
                </HeaderMenuItem>
              </HeaderNavigation>
              <HeaderGlobalBar>
                <HeaderGlobalAction aria-label="Search">
                  <Search size={20} />
                </HeaderGlobalAction>
                <HeaderGlobalAction aria-label="Notifications">
                  <Notification size={20} />
                </HeaderGlobalAction>
                <HeaderGlobalAction aria-label="User">
                  <UserAvatar size={20} />
                </HeaderGlobalAction>
              </HeaderGlobalBar>
              <SideNav aria-label="Side navigation" expanded isPersistent>
                <SideNavItems>
                  <SideNavLink
                    renderIcon={DashboardIcon}
                    href="/"
                    onClick={handleNav('/')}
                    isActive={isActive('/')}
                  >
                    Dashboard
                  </SideNavLink>
                  <SideNavLink
                    renderIcon={FlowData}
                    href="/processes"
                    onClick={handleNav('/processes')}
                    isActive={isActive('/processes')}
                  >
                    Processes
                  </SideNavLink>
                  <SideNavLink
                    renderIcon={TaskComplete}
                    href="/tasks"
                    onClick={handleNav('/tasks')}
                    isActive={isActive('/tasks')}
                  >
                    Tasks
                  </SideNavLink>
                  <SideNavLink
                    renderIcon={ColorPalette}
                    href="/components"
                    onClick={handleNav('/components')}
                    isActive={isActive('/components')}
                  >
                    Components
                  </SideNavLink>
                  <SideNavLink
                    renderIcon={Application}
                    href="/custom"
                    onClick={handleNav('/custom')}
                    isActive={isActive('/custom')}
                  >
                    Custom
                  </SideNavLink>
                </SideNavItems>
              </SideNav>
            </Header>
          </Theme>
          <Content style={{ marginLeft: '16rem', minHeight: 'calc(100vh - 3rem)' }}>
            {children}
          </Content>
        </>
      )}
    />
  );
}
