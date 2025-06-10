import request from '@/utils/request'

export function getDictList(type) {
    return request({
        url: '/system/dictData/dictDataList',
        method: 'get',
        params: type
    })
}
export function addDict(data) {
    return request({
        url: '/system/dictData/addDictData',
        method: 'post',
        data: data
    })
}
export function getDictDetail(params) {
    return request({
        url: '/system/dictData/getDictDataById',
        method: 'get',
        params: params
    })
}
export function editDict(params) {
    return request({
        url: `/system/dictData/editDictData`,
        method: 'put',
        data: params
    })
}

export function delDict(data) {
    return request({
        url: `/system/dictData/remove/` + data.id,
        method: 'delete'
    })
}

export function getSettings(params) {
    return request({
        url: '/system/settings/getSettings',
        method: 'get',
        params: params
    })
}
