import request from "@/utils/request";

//采购申请
export function getInspection(params) {
    return request({
        url: '/process/inspection/list',
        method: 'get',
        params: params
    })
}

export function addInspection(data) {
    return request({
        url: '/process/inspection/insert',
        method: 'post',
        data: data
    })
}

export function editInspection(params) {
    return request({
        url: `/process/inspection/update`,
        method: 'post',
        data: params
    })
}

export function delInspection(data) {
    return request({
        url: `/process/inspection/deleted?inspectionId=${data}`,
        method: 'get'
    })
}

