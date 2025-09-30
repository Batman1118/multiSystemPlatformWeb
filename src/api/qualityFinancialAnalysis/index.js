import request from "@/utils/request";

export function getEconomy(params) {
    return request({
        url: '/quality/economy/list',
        method: 'get',
        params: params
    })
}


export function addEconomy(data) {
    return request({
        url: '/quality/economy/insert',
        method: 'post',
        data: data
    })
}

export function editEconomy(params) {
    return request({
        url: `/quality/economy/update`,
        method: 'post',
        data: params
    })
}

export function delEconomy(data) {
    return request({
        url: `/quality/economy/deleted?economyId=${data}`,
        method: 'get'
    })
}

