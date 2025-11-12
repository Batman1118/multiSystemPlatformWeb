import request from '@/utils/request'


export function getDepart(params) {
    return request({
        url: '/system/dept/list',
        method: 'get',
        params: params
    })
}
export function getDepartById(id) {
    return request({
        url: '/system/dept/list/' + id,
        method: 'get',
    })
}


export function getDeptTreeList(params) {
    return request({
        url: '/system/dept/treeList',
        method: 'get',
        params: params
    })
}

export function getDepartByPage(params) {
    return request({
        url: '/system/dept/pageList',
        method: 'get',
        params: params
    })
}


export function saveDepart(data) {
    return request({
        url: '/system/dept/save',
        method: 'post',
        data: data
    })
}

export function delDepart(deptId) {
    return request({
        url: `/system/dept/${deptId}`,
        method: 'delete'
    })
}

export function getCompany(params) {
    return request({
        url: '/system/company/list',
        method: 'get',
        params: params
    })
}

export function getSysClause(params) {
    return request({
        url: '/system/clauseManagement/getSysClauseManagements',
        method: 'get',
        params: params
    })
}

export function getDeptInfo(deptId) {
    return request({
        url: `/system/dept/${deptId}`,
        method: 'get'
    })
}

export function saveResponsibility(data) {
    return request({
        url: '/system/dept/saveResponsibility',
        method: 'post',
        data: data
    })
}

export function initDistribution(params) {
    return request({
        url: '/system/dept/initFunctionalDistribution',
        method: 'get',
        params: params
    })
}

export function getDistribution(params) {
    return request({
        url: '/system/dept/functionalDistributionList',
        method: 'get',
        params: params
    })
}

export function getFunctionalRemarkList(params) {
    return request({
        url: '/system/dept/functionalRemarkList',
        method: 'get',
        params: params
    })
}

export function saveDistribution(data) {
    return request({
        url: '/system/dept/saveFunctionalDistribution',
        method: 'post',
        data: data
    })
}
