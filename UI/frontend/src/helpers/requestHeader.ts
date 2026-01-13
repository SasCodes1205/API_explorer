import Cookies from 'js-cookie';

export function requestHeader(method:any) {
    const csrfToken = Cookies.get('csrf_token');
    console.log(csrfToken);

    if (method === 'POST') {
        return {
            "Content-Type": "application/json",
        };
    }

    if (method === 'POST_NEW') {
        return {
            "Content-Type": "application/json",
            "X-CSRF-Token": csrfToken
        };
    }

    if (method === 'GET') {
        return {
            "Content-Type": "application/json"
        };
    }

    if (method === 'GET_NEW') {
        return {
            "Content-Type": "application/json",
            "X-CSRF-Token": csrfToken
        };
    }
    else {
        return {
            "Content-Type": "application/json",
        };
    }
}
