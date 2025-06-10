import request from '@/utils/request'


export function delPic(path) {
    return request({
        url: '/system/common/removeFile',
        method: 'delete',
        params: path,
        timeout: 20000
    })
}



export function getBanner(params) {
    return request({
        url: '/system/carousel/list',
        method: 'get',
        params: params
    })
}

export function addBanner(data) {
    return request({
        url: '/system/carousel',
        method: 'post',
        data: data
    })
}

export function editBanner(params) {
    return request({
        url: `/system/carousel`,
        method: 'put',
        data: params
    })
}

export function delBanner(data) {
    return request({
        url: `/system/carousel/` + data,
        method: 'delete'
    })
}

export function getBannerById(params) {
    return request({
        url: '/system/carousel/' +params ,
        method: 'get',
        params: params
    })
}


