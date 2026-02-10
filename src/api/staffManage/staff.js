import request from '@/utils/request'

export function getRosterList(params) {
    return request({
        url: '/company/roster/list',
        method: 'get',
        params: params
    })
}

export function saveRoster(data) {
    return request({
        url: '/company/roster/insert',
        method: 'post',
        data: data
    })
}

export function updateRoster(data) {
    return request({
        url: '/company/roster/update',
        method: 'post',
        data: data
    })
}

export function delRoster(params) {
    return request({
        url: '/company/roster/deleted',
        method: 'get',
        params: params
    })
}

export function getInfoPlatforms(params) {
    return request({
        url: '/system/informationPlatform/getInformationPlatforms',
        method: 'get',
        params: params
    })
}

export function updateInfoPlatforms(data) {
    return request({
        url: '/system/informationPlatform/saveInformationPlatform',
        method: 'post',
        data: data
    })
}

export function delInfoPlatforms(params) {
    return request({
        url: '/system/informationPlatform/delInformationPlatform',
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

export function updateSysClause(data) {
    return request({
        url: '/system/clauseManagement/saveSysClauseManagement',
        method: 'post',
        data: data
    })
}

export function copySysClause(params) {
    return request({
        url: '/system/clauseManagement/copySysClauseManagements',
        method: 'get',
        params: params
    })
}

export function uploadTemplate(data) {
    return request({
        url: '/company/industryTemplate/upload',
        method: 'post',
        data: data
    })
}

export function delSysClause(params) {
    return request({
        url: '/system/clauseManagement/delSysClauseManagement',
        method: 'get',
        params: params
    })
}

export function getIndustryTemp(params) {
    return request({
        url: '/company/industryTemplate/list',
        method: 'get',
        params: params
    })
}

export function addIndustryTemp(data) {
    return request({
        url: '/company/industryTemplate/insert',
        method: 'post',
        data: data
    })
}

export function updateIndustryTemp(data) {
    return request({
        url: '/company/industryTemplate/update',
        method: 'post',
        data: data
    })
}

export function delIndustryTemp(params) {
    return request({
        url: '/company/industryTemplate/deleted',
        method: 'get',
        params: params
    })
}

//岗位职务说明
export function getJob(params) {
    return request({
        url: '/system/user/position/jobList',
        method: 'get',
        params: params
    })
}

export function addJob(data) {
    return request({
        url: '/system/user/position/savejob',
        method: 'post',
        data: data
    })
}

export function updateJob(data) {
    return request({
        url: '/system/user/position/updatejob',
        method: 'post',
        data: data
    })
}

export function delJob(params) {
    return request({
        url: '/system/user/position/deletedjob',
        method: 'get',
        params: params
    })
}

export function updateSpecialCertificate(data) {
    return request({
        url: '/system/user/specialCertificate',
        method: 'put',
        data: data
    })
}

export function getDepEmpsDetail(params) {
    return request({
        url: '/system/user/getUserData',
        method: 'get',
        params: params
    })
}

export function getSituationSumDetail(params) {
    return request({
        url: '/system/statistics/getCompanyStatistics',
        method: 'get',
        params: params
    })
}
