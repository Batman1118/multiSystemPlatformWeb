import request from "@/utils/request";


//评价
export function getCaralogFile(params) {
    return request({
        url: '/quality-target/document/list',
        method: 'get',
        params: params
    })
}

export function addCaralogFile(data) {
    return request({
        url: '/quality-target/project/insert',
        method: 'post',
        data: data
    })
}

export function editCaralogFile(params) {
    return request({
        url: `/quality-target/project/update`,
        method: 'post',
        data: params
    })
}

// export function delCaralogFile(data) {
//     return request({
//         url: `/composite/expect/evaluate/deleted?expectEvaluateId=${data}`,
//         method: 'get'
//     })
// }
