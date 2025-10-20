import request from '@/utils/request'


export function getTrainPlanPage(params) {
    return request({
        url: '/course/plan/list',
        method: 'get',
        params: params
    })
}

export function getTrainPlanAll(params) {
    return request({
        url: '/course/plan/listByStatue',
        method: 'get',
        params: params
    })
}


export function addTrainPlan(data) {
    return request({
        url: '/course/plan/insert',
        method: 'post',
        data: data
    })
}

export function editTrainPlan(params) {
    return request({
        url: `/course/plan/update`,
        method: 'post',
        data: params
    })
}

export function delTrainPlan(data) {
    return request({
        url: `/course/plan/deleted?trainPlanId=${data}`,
        method: 'get'
    })
}


