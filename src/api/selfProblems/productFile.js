import request from '@/utils/request'


export function getProductFilePage(params) {
    return request({
        url: '/quality-target/productItem/list',
        method: 'get',
        params: params
    })
}

export function getProductFileList(params) {
    return request({
        url: '/quality-target/document/listAll',
        method: 'get',
        params: params
    })
}



export function addProductFile(data) {
    return request({
        url: '/quality-target/productItem/insert',
        method: 'post',
        data: data
    })
}

export function editProductFile(params) {
    return request({
        url: `/quality-target/productItem/update`,
        method: 'post',
        data: params
    })
}

export function delProductFile(data) {
    return request({
        url: `/quality-target/productItem/deleted?itemId=${data}`,
        method: 'get'
    })
}

export function copeCatalogue(params) {
    return request({
        url: `/quality-target/catalogue/copy`,
        method: 'post',
        data: params
    })
}

//项目
export function getProductSetPage(params) {
    return request({
        url: '/quality-target/item/list',
        method: 'get',
        params: params
    })
}
export function getProductSet(params) {
    return request({
        url: '/quality-target/item/listAll',
        method: 'get',
        params: params
    })
}


export function addProductSet(data) {
    return request({
        url: '/quality-target/item/insert',
        method: 'post',
        data: data
    })
}

export function editProductSet(params) {
    return request({
        url: `/quality-target/item/update`,
        method: 'post',
        data: params
    })
}

export function delProductSet(data) {
    return request({
        url: `/quality-target/item/deleted?itemId=${data}`,
        method: 'get'
    })
}


