const validateUsername = (username) => {
    const pattern = /^[a-zA-Z0-9._]+$/;
    if (!pattern.test(username)) return false;
    if (username.startsWith('.') || username.startsWith('_')) return false;
    if (username.endsWith('.') || username.endsWith('_')) return false;
    return true;
}

const validateEmail = (email) => {
    const pattern = /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;
    return pattern.test(email);
}

const validatePassword = (password) => {
   const pattern = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()\-+.]).{6,20}$/;
   return pattern.test(password);

}

export {
    validateEmail,
    validateUsername,
    validatePassword,
};
