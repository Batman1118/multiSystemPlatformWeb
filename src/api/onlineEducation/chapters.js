import request from "@/utils/request";


export function checkChapterName(data) {
    return request({
        url: '/course-chapter/checkNameUnique',
        method: 'post',
        data: data
    })
}
export function getChapters(params) {
    return request({
        url: '/course-chapter/getCourseChapter',
        method: 'get',
        params: params
    })
}

export function addChapter(data) {
    return request({
        url: '/course-chapter',
        method: 'post',
        data: data
    })
}

export function addChapterPeriod(data) {
    return request({
        url: '/course-chapter-period',
        method: 'post',
        data: data
    })
}

export function editChapter(params) {
    return request({
        url: `/course-chapter`,
        method: 'put',
        data: params
    })
}
export function editChapterPeriod(params) {
    return request({
        url: `/course-chapter-period`,
        method: 'put',
        data: params
    })
}

export function getChapterById(params) {
    return request({
        url: '/course-chapter/' +params ,
        method: 'get',
        params: params
    })
}


export function delChapter(data) {
    return request({
        url: `/course-chapter/` + data,
        method: 'delete'
    })
}
export function delPeriod(data) {
    return request({
        url: `/course-chapter-period/` + data,
        method: 'delete'
    })
}
