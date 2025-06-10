import request from '@/utils/request'

export function getExam(param) {
    return request({
        url: '/exam-paper/list',
        method: 'get',
        params: param
    })
}

export function addExam(data) {
    return request({
        url: '/exam-paper',
        method: 'post',
        data: data
    })
}


export function editExam(params) {
    return request({
        url: `/exam-paper`,
        method: 'put',
        data: params
    })
}


export function delExam(userId) {
    return request({
        url: '/exam-paper/' + userId,
        method: 'delete'
    })
}

export function checkExamName(data) {
    return request({
        url: '/exam-paper/checkNameUnique',
        method: 'post',
        data: data
    })
}

//试卷与学员关系
//试卷下的学员列表(分页)
export function getExamStudent(param) {
    return request({
        url: '/paper-student/list',
        method: 'get',
        params: param
    })
}
// 校验学员是否已存在
export function checkExamStudentUnique(data) {
    return request({
        url: '/paper-student/checkStudentUnique',
        method: 'post',
        data: data
    })
}
 // 批量新增学员
export function examAddStudent(data) {
    return request({
        url: '/paper-student/batchAdd',
        method: 'post',
        data: data
    })
}
 // 批量删除学员
export function examDelStudent(data) {
    return request({
        url: '/paper-student/batchDelete',
        method: 'delete',
        data: data
    })
}

 // 删除学员
export function delExamStu(userId) {
    return request({
        url: '/paper-student/' + userId,
        method: 'delete'
    })
}

//根据id查询学院试卷信息
export function getPaperStu(param) {
    return request({
        url: '/paper-student/getPaperStudentById',
        method: 'get',
        params: param
    })
}
//根据id试卷信息
export function getPaper(id) {
    return request({
        url: '/exam-paper/'+id,
        method: 'get',
    })
}

//提交批改试卷
export function doConfirmExam(data) {
    return request({
        url: '/paper-student/doReview',
        method: 'post',
        data: data
    })
}
