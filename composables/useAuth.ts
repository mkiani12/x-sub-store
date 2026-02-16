export const useAuth = () => {
    const user = useState<any>('user', () => null);

    const login = async (body: any) => {
        await $fetch('/api/admin/auth/login', {
            method: 'POST',
            body
        });
        await fetchUser();
    };

    const logout = async () => {
        await $fetch('/api/admin/auth/logout', { method: 'POST' });
        user.value = null;
        navigateTo('/admin/login');
    };

    const fetchUser = async () => {
        try {
            const data = await $fetch('/api/admin/me');
            user.value = data.user;
        } catch (e) {
            user.value = null;
        }
    };

    return { user, login, logout, fetchUser };
};
