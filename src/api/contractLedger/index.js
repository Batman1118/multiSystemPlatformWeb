import request from "@/utils/request";

export function getLedger(params) {
    return request({
        url: '/market/ledger/list',
        method: 'get',
        params: params
    })
}

export function addLedger(data) {
    return request({
        url: '/market/ledger/insert',
        method: 'post',
        data: data
    })
}

export function editLedger(params) {
    return request({
        url: `/market/ledger/update`,
        method: 'post',
        data: params
    })
}

export function delLedger(data) {
    return request({
        url: `/market/ledger/deleted?ledgerId=${data}`,
        method: 'get'
    })
}
