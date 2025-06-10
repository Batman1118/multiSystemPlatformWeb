import request from '@/utils/request'

export function getArea() {
    return request({
        url: '/system/region/regionTree',
        method: 'get'
    })
}

export function addArea(data) {
    return request({
        url: '/system/region/addRegion',
        method: 'post',
        data: data
    })
}

export function editArea(params) {
    return request({
        url: `/system/region/editRegion`,
        method: 'put',
        data: params
    })
}

export function delArea(data) {
    return request({
        url: `/system/region/remove/` + data.id,
        method: 'delete'
    })
}
