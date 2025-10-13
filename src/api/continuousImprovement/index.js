import request from "@/utils/request";

export function getInside(params) {
    return request({
        url: '/continuous/inside/list',
        method: 'get',
        params: params
    })
}
export function getInsideById(params) {
    return request({
        url: '/continuous/inside/listByid',
        method: 'get',
        params: params
    })
}


export function addInside(data) {
    return request({
        url: '/continuous/inside/insert',
        method: 'post',
        data: data
    })
}

export function editInside(params) {
    return request({
        url: `/continuous/inside/update`,
        method: 'post',
        data: params
    })
}

export function delInside(data) {
    return request({
        url: `/continuous/inside/deleted?improveId=${data}`,
        method: 'get'
    })
}

