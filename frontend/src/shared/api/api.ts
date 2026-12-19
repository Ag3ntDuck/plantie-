const API_URL = 'http://localhost:3000/api'

type ApiMethod =   'POST' | 'GET'

export interface RequestParams {
    method?: ApiMethod,
    path: string,
    headers?: unknown,
    body?: unknown
}

export interface ApiError {
    name: string,
    code: number,
    reason?: string,
    visualType?: 'modal' | 'popup'
}


export const doRequest = async (params: RequestParams) => {
    const {method = 'GET', path, headers, body} = params
    const url = `${API_URL}${path}`

    let requestHeaders: Record<string, string> = {
        "Content-Type": "application/json",
    }
    if (headers) {
        requestHeaders = {...requestHeaders, ...headers}
    }

    let requestBody: BodyInit | undefined

    if (method !== 'GET' && body) {
        requestBody = JSON.stringify(body)
    }

    try {
        const resp = await fetch(url, {
            method: method,
            headers: requestHeaders,
            body: requestBody
        })

        if (!resp.ok) {

            if (resp.status === 409) {
                return {
                    name: resp.statusText,
                    code: resp.status,
                    reason: 'На эту почту уже существует аккаунт'
                }
            } else if (resp.status === 401) {
                return {
                    name: resp.statusText,
                    code: resp.status,
                    reason: 'Не верные пароль или почта'
                }
            } else {
                return {
                    name: resp.statusText,
                    code: resp.status,
                    reason: 'Что-то сломалось'
                }
            }

        }

           return {
               name: resp.statusText,
               code: resp.status,
               reason: 'Успешно'
           }


    } catch (e: unknown) {
          return {
              name: 'Ошибка при отправке запроса',
              code: 1337,
              reason: 'Хуй знает'
        }
    }

}