import 'dotenv/config'

//Standard user data
export const standard_user_email = (): string | undefined => {
    return process.env.STANDARD_USER_EMAIL
}

export const standard_user_password = (): string | undefined => {
    return process.env.STANDARD_USER_PASSWORD
}

export const apiKeys = {
     reqResApi:{
        apiKey: process.env.REQRES_API_KEY || '',
    }
}

export const via_path_ubuntu_server_username = (): string | undefined => {
    return process.env.VIA_PATH_UBUNTU_SERVER_USERNAME
}

export const via_path_ubuntu_server_password = (): string | undefined => {
    return process.env.VIA_PATH_UBUNTU_SERVER_PASSWORD
}

export const via_path_windows_server_username = (): string | undefined => {
    return process.env.VIA_PATH_WINDOWS_SERVER_USERNAME
}

export const via_path_windows_server_password = (): string | undefined => {
    return process.env.VIA_PATH_WINDOWS_SERVER_PASSWORD
}