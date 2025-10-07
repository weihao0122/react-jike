const TOKENKEY='token_key'
function setToken(token){
    localStorage.setItem(TOKENKEY,token)
}
function getToken(){
    return localStorage.getItem(TOKENKEY)
}

function removeToken(){
    localStorage.removeToken(TOKENKEY)
}
export {
    setToken,
    getToken,
    removeToken
}