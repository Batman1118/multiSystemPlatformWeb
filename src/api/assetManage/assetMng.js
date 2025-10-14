import request from '@/utils/request'

export function getAnnualVerificationPlanList(params) {
    return request({
        url: '/system/annualVerificationPlan/selectAnnualVerificationPlanList',
        method: 'get',
        params: params
    })
}

export function saveAnnualVerificationPlan(data) {
    return request({
        url: '/system/annualVerificationPlan/saveAnnualVerificationPlan',
        method: 'post',
        data: data
    })
}

export function delAnnualVerificationPlan(params) {
    return request({
        url: '/system/annualVerificationPlan/deletedAnnualVerificationPlan',
        method: 'get',
        params: params
    })
}

export function getAnnualVerificationPlanDetail(params) {
    return request({
        url: '/system/annualVerificationPlan/getAnnualVerificationPlan',
        method: 'get',
        params: params
    })
}

export function getCalibrationMonitoringEquipmentList(params) {
    return request({
        url: '/system/calibrationMonitoringEquipment/selectCalibrationMonitoringEquipmentList',
        method: 'get',
        params: params
    })
}

export function saveCalibrationMonitoringEquipment(data) {
    return request({
        url: '/system/calibrationMonitoringEquipment/saveCalibrationMonitoringEquipment',
        method: 'post',
        data: data
    })
}

export function delCalibrationMonitoringEquipment(params) {
    return request({
        url: '/system/calibrationMonitoringEquipment/deletedCalibrationMonitoringEquipment',
        method: 'get',
        params: params
    })
}

export function getSixInspectionList(params) {
    return request({
        url: '/system/sixInspection/selectSixInspectionList',
        method: 'get',
        params: params
    })
}

export function saveSixInspection(data) {
    return request({
        url: '/system/sixInspection/saveSixInspection',
        method: 'post',
        data: data
    })
}

export function delSixInspection(params) {
    return request({
        url: '/system/sixInspection/deletedSixInspection',
        method: 'get',
        params: params
    })
}

export function getSixInspectionDetail(params) {
    return request({
        url: '/system/sixInspection/getSixInspection',
        method: 'get',
        params: params
    })
}

export function getInternalKnowledgeList(params) {
    return request({
        url: '/system/internal-knowledge/selectInternalKnowledgeList',
        method: 'get',
        params: params
    })
}

export function saveInternalKnowledge(data) {
    return request({
        url: '/system/internal-knowledge/saveInternalKnowledge',
        method: 'post',
        data: data
    })
}

export function delInternalKnowledge(params) {
    return request({
        url: '/system/internal-knowledge/deletedInternalKnowledge',
        method: 'get',
        params: params
    })
}

export function uploadInternalKnowledge(data) {
    return request({
        url: '/system/internal-knowledge/importInternalKnowledge',
        method: 'post',
        data: data
    })
}

export function uploadExternalKnowledge(data) {
    return request({
        url: '/system/externalKnowledge/importExternalKnowledge',
        method: 'post',
        data: data
    })
}

export function getExternalKnowledgeList(params) {
    return request({
        url: '/system/externalKnowledge/selectExternalKnowledgeList',
        method: 'get',
        params: params
    })
}

export function saveExternalKnowledge(data) {
    return request({
        url: '/system/externalKnowledge/saveExternalKnowledge',
        method: 'post',
        data: data
    })
}

export function delExternalKnowledge(params) {
    return request({
        url: '/system/externalKnowledge/deletedExternalKnowledge',
        method: 'get',
        params: params
    })
}
