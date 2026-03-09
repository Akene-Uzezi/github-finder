class Github {
    constructor() {
        this.client_id = 'Ov23li7a3L5CVlJJZXq6';
        this.client_secret = 'a282c3ee4c97cb08bf48389268f647553ea71407';
        this.repos_count = 5;
        this.repos_sort = 'created: asc';
    }

    async getUsers(user) {
        const profileResponse = await fetch
        (`https://api.github.com/users/${user}?client_id=${this.client_id}&client_secret=${this.client_secret}`);

        const repoResponse = await fetch
        (`https://api.github.com/users/${user}/repos?/per_page=${this.repos_count}&sort=${this.repos_sort}&client_id=${this.client_id}&client_secret=${this.client_secret}`);

        const profile = await profileResponse.json();
        const repos = await repoResponse.json();

        return {
            profile,
            repos
        }
    }
}