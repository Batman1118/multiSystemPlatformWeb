import request from '@/utils/request'

export function getDocDistributeCollectList(params) {
    return request({
        url: '/system/documentDistributionCollection/selectDocumentDistributionCollectionList',
        method: 'get',
        params: params
    })
}

export function saveDocDistributeCollect(data) {
    return request({
        url: '/system/documentDistributionCollection/saveDocumentDistributionCollection',
        method: 'post',
        data: data
    })
}

export function delDocDistributeCollect(params) {
    return request({
        url: '/system/documentDistributionCollection/deletedDocumentDistributionCollection',
        method: 'get',
        params: params
    })
}

export function getDocDistributeCollectDetail(params) {
    return request({
        url: '/system/documentDistributionCollection/getDocumentDistributionCollection',
        method: 'get',
        params: params
    })
}

export function getDocChangesInvalidateList(params) {
    return request({
        url: '/system/documentChangesInvalidated/selectDocumentChangesInvalidatedList',
        method: 'get',
        params: params
    })
}

export function saveDocChangesInvalidate(data) {
    return request({
        url: '/system/documentChangesInvalidated/saveDocumentChangesInvalidated',
        method: 'post',
        data: data
    })
}

export function delDocChangesInvalidate(params) {
    return request({
        url: '/system/documentChangesInvalidated/deletedDocumentChangesInvalidated',
        method: 'get',
        params: params
    })
}

export function getDocChangesInvalidateDetail(params) {
    return request({
        url: '/system/documentChangesInvalidated/getDocumentChangesInvalidated',
        method: 'get',
        params: params
    })
}

export function getDocBorrowCopyList(params) {
    return request({
        url: '/system/documentBorrowCopy/selectDocumentBorrowCopyList',
        method: 'get',
        params: params
    })
}

export function saveDocBorrowCopy(data) {
    return request({
        url: '/system/documentBorrowCopy/saveDocumentBorrowCopy',
        method: 'post',
        data: data
    })
}

export function delDocBorrowCopy(params) {
    return request({
        url: '/system/documentBorrowCopy/deletedDocumentBorrowCopy',
        method: 'get',
        params: params
    })
}

export function getDocBorrowCopyDetail(params) {
    return request({
        url: '/system/documentBorrowCopy/getDocumentBorrowCopy',
        method: 'get',
        params: params
    })
}

export function getDocDestructionApplyList(params) {
    return request({
        url: '/system/documentDestructionApply/selectDocumentDestructionApplyList',
        method: 'get',
        params: params
    })
}

export function saveDocDestructionApply(data) {
    return request({
        url: '/system/documentDestructionApply/saveDocumentDestructionApply',
        method: 'post',
        data: data
    })
}

export function delDocDestructionApply(params) {
    return request({
        url: '/system/documentDestructionApply/deletedDocumentDestructionApply',
        method: 'get',
        params: params
    })
}
