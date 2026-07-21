let accountsBtn = document.querySelector('.js-accounts');

async function getAccounts() {
    let accounts = await fetch('http://localhost:5000/users').then((response) => {
        return response.json();
    });
    console.log(accounts);
    let accountsHtml = '';
    accounts.forEach((user) => {
        let color;
        let bgColor;
        if (user.status === 'active') {
            color = 'white';
            bgColor = 'green';
        }
        else if (user.status === 'inactive') {
            color = 'black';
            bgColor =  'orange';
        }
        else {
            color = 'white';
            bgColor = 'red';
        }
        let html = `<div>
                        <div class="user-container">
                            <div class="user">
                                <div class="id-pfp-container">
                                    <div class="id-pfp">
                                        <p>${user.id}</p>
                                    </div>
                                </div>
                                <div>
                                    <p>${user.name}</p>                                    
                                </div>
                                <div>
                                    <p>${user.email}</p>                                   
                                </div>
                                <div>
                                    <p>${user.phone}</p>                               
                                </div>
                                <div>
                                    <p>${user.role}</p>                              
                                </div>
                                <div>
                                    <p style="color: ${color}; background-color: ${bgColor}; padding: 5px 10px; border-radius: 10px;">${user.status}</p>
                                </div>
                                <div>
                                    <button class="edit-button" style="background-color: red;">
                                       <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="white"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg>
                                    </button>
                                    <button class="edit-button" style="background-color: white;">
                                       <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="black"><path d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z"/></svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>`;
        accountsHtml += html;
    });
    let usersContainer =  document.querySelector('.js-users');
    usersContainer.innerHTML = accountsHtml;
}

accountsBtn.addEventListener('click', () => {
    getAccounts();
})