import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { usePage, Link } from '@inertiajs/react';
import { SharedData, NavItem } from '@/types';
import { dashboard } from '@/routes';
import {
    Bed,
    BookOpen,
    Building2,
    CalendarCheck,
    Folder,
    LayoutGrid,
    Users,
} from 'lucide-react';
import AppLogo from './app-logo';

/* -------------------- NAV ITEMS -------------------- */

const managerNavItems: NavItem[] = [
    { title: 'Dashboard', href: dashboard(), icon: LayoutGrid },
    { title: 'Rooms', href: '/rooms', icon: Bed },
    { title: 'Guests', href: '/guests', icon: Users },
    { title: 'Bookings', href: '/bookings', icon: CalendarCheck },
];

const adminNavItems: NavItem[] = [
    { title: 'Dashboard', href: dashboard(), icon: LayoutGrid },
    { title: 'Assign Manager', href: '/assign-manager', icon: Users },
    { title: 'Manage Hotels', href: '/hotels', icon: Building2 },
];

const footerNavItems: NavItem[] = [
    { title: 'Repository', href: 'https://github.com/laravel/react-starter-kit', icon: Folder },
    { title: 'Documentation', href: 'https://laravel.com/docs/starter-kits#react', icon: BookOpen },
];

/* -------------------- SIDEBAR -------------------- */

export function AppSidebar() {
    const { auth } = usePage<SharedData>().props;
    const user = auth?.user;

    // ✅ DEFAULT: haddii role la waayo → manager menu
    const navItems: NavItem[] =
        user?.role === 'admin' ? adminNavItems : managerNavItems;

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={navItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
