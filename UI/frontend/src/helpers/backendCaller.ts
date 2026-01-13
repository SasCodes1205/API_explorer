import { requestHeader } from '.';
import { Dispatch } from 'redux';
import { commonActions } from '../actions';
import { ERROR_MESSAGES } from '../constants';
import { commonServices, deleteEndpoint } from '../services';

export const requestMethods = {
    post,
    get,
    getNew,
    postNew,
    del,
};

function post(url: string, data: any, dispatch: Dispatch) {
    const requestOptions: any = {
        method: 'POST',
        headers: {
            ...requestHeader('POST'),
        },
        body: JSON.stringify(data),
    };

    return fetch(url, requestOptions)
        .then(response => {
            return handleResponseWithAllData(response, dispatch);
        })
        .then(data => {
            return data;
        })
        .catch(error => {
            handleError(error, 'POST', dispatch);
        });
}

function postNew(url: string, data: any, dispatch: Dispatch) {
    const requestOptions: any = {
        method: 'POST',
        headers: {
            ...requestHeader('POST_NEW'),
        },
        credentials: 'include',
        body: JSON.stringify(data)
    };

    return fetch(url, requestOptions)
        .then(response => {
            if (response.status === 401) {
                return dispatch(commonServices.refreshTokens() as any).then(() => {
                    return fetch(url, requestOptions);
                });
            }
            return response;
        })
        .then(response => handleResponseWithAllData(response, dispatch))
        .then(data => {
            return data;
        })
        .catch(error => {
            handleError(error, 'POST', dispatch);
        });
}


function getNew(url: string, dispatch: Dispatch) {
    console.log(url)
    const requestOptions: any = {
        method: 'GET',
        headers: {
            ...requestHeader('GET_NEW'),
        },
        credentials: 'include'
    };

    return fetch(url, requestOptions)
        .then(response => {
            if (response.status === 401) {
                return dispatch(commonServices.refreshTokens() as any).then(() => {
                    return fetch(url, requestOptions);
                });
            }
            return response;
        })
        .then(response => handleResponseWithAllData(response, dispatch))
        .then(data => {
            console.log("------------------------")
            console.log(data)
            return data;
        })
        .catch(error => {
            handleError(error, 'GET', dispatch);
        });
}


function get(url: string, dispatch: Dispatch) {
    const requestOptions: any = {
        method: 'GET',
        headers: {
            ...requestHeader('GET'),
        }
    };

    return fetch(url, requestOptions)
        .then(response => {
            return handleResponseWithAllData(response, dispatch);
        })
        .then(data => {
            return data;
        })
        .catch(error => {
            handleError(error, 'GET', dispatch);
        });
}
function del(url: string, dispatch: Dispatch) {
  const requestOptions: any = {
    method: "DELETE",
    headers: {
      ...requestHeader("DELETE"),
    },
  };

  return fetch(url, requestOptions)
    .then((response) => handleResponseWithAllData(response, dispatch))
    .then((data) => data)
    .catch((error) => handleError(error, "DELETE", dispatch));
}



function handleResponseWithAllData(response: any, dispatch: Dispatch) {
    return response.text().then(text => {
        let responseData;
        try {
            responseData = text && JSON.parse(text);
        } catch (error) {
            if (error instanceof Error) {
                throw new Error('Error parsing JSON: ' + error.message);
            } else {
                throw new Error('Unknown error occurred during JSON parsing');
            }
        }

        if (!response.ok) {
            handleHTTPError(response.status, dispatch);
        }

        let responseObj = {
            data: responseData,
            status: response.status
        };
        return responseObj;
    });
}


function handleHTTPError(status: number, dispatch: Dispatch) {
    let errorMessage = ERROR_MESSAGES[status] || ERROR_MESSAGES.default;
    dispatch(commonActions.showMessage("error", errorMessage));
    throw new Error(errorMessage);
}

function handleError(error: any, method: string, dispatch: Dispatch) {
    let userFriendlyMessage;
    if (error instanceof TypeError && error.message === "Failed to fetch") {
        // This specific message is usually thrown when the network request cannot be made at all.
        userFriendlyMessage = "No internet connection available. Please check your connection and try again.";
    } else if (error instanceof TypeError) {
        userFriendlyMessage = `There was a problem connecting to the server during the ${method} request. Please try again later.`;
    } else if (error.message.includes('HTTP error!')) {
        userFriendlyMessage = `A server error occurred during the ${method} request. Please try again later.`;
    } else if (error.message.includes('Error parsing JSON')) {
        userFriendlyMessage = `There was a problem understanding the server's response during the ${method} request. Please contact support.`;
    } else {
        userFriendlyMessage = error.message || `An unexpected error occurred during the ${method} request. Please try again.`;
    }
    dispatch(commonActions.showMessage("error", userFriendlyMessage));
}
