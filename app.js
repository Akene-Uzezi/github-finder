const github = new Github();

const ui = new UI();

const searchUser = document.getElementById('searchUser');

searchUser.addEventListener('keyup', (e) => {
    const usertext = e.target.value;

    if(usertext !== '') {
        github.getUsers(usertext)
              .then(data => {
                if(data.profile.message === 'Not Found') {
                    // Show Alert
                    ui.showAlert('User Not Found', 'alert alert-danger');
                } else {
                    // Show Profile
                    ui.showProfile(data.profile);
                    ui.showRepos(data.repos);
                }
              })
    } else {
        //Clear Profile
        ui.clearProfile();
    }
});