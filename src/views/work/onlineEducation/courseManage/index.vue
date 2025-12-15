<template>
  <div class="app-container">
    <div style="display: flex;justify-content: space-between">
      <el-form :inline="true" style="display: flex;align-items: center;flex-wrap: wrap;" >
        <el-form-item>
          <el-button
              type="primary"
              plain
              icon="Plus"
              @click="openDialog('add',{})"
              v-hasPermi="['courseManage:list:add']"
          >新增</el-button>
        </el-form-item>
        <el-form-item label="课程名称：" >
          <el-input v-model="data.queryParams.name" placeholder="请输入课程名称"></el-input>
        </el-form-item>
        <el-form-item label="审核状态：" >
          <el-select v-model="data.queryParams.state" placeholder="请选择审核状态" clearable>
            <el-option
                v-for="item in data.stateList"
                :key="item.id"
                :label="item.name"
                :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item >
          <el-button
              type="primary"
              @click="getList"
          >查询</el-button>
          <el-button
              type="primary"
              plain
              @click="reset"
          >重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <!-- 表格数据 -->
    <el-table v-loading="loading" :data="dataList" :border="true">
      <el-table-column label="序号" type="index" align="center" width="80" />
<!--      <el-table-column label="封面" prop="logo" align="center"  width="130">-->
<!--        <template #default="scope">-->
<!--          <div class="demo-image__preview" v-if="scope.row.logo && scope.row.logo.length>0">-->
<!--            <el-image-->
<!--                style="width: 100px; height: 100px"-->
<!--                :src= "scope.row.logo[0]"-->
<!--                :zoom-rate="1.2"-->
<!--                :max-scale="7"-->
<!--                :min-scale="0.2"-->
<!--                :preview-src-list="scope.row.logo"-->
<!--                :initial-index="0"-->
<!--                fit="cover"-->
<!--                :preview-teleported=true-->
<!--            />-->
<!--          </div>-->
<!--        </template>-->
<!--      </el-table-column>-->
      <el-table-column label="课程名称" prop="name" align="center"  />
      <el-table-column label="课程分类" prop="categoryName" align="center" />
<!--      <el-table-column label="要求课时" prop="period" align="center" >-->
<!--        <template #default="scope">-->
<!--          <span>{{ scope.row.period?(scope.row.period/60).toFixed(2).replace(/\.00$/, '') + '分钟':'' }}</span>-->
<!--        </template>-->
<!--      </el-table-column>-->
<!--      <el-table-column label="提交单位" prop="companyName" align="center" />-->
<!--      <el-table-column label="审核状态" prop="state" align="center" >-->
<!--        <template #default="scope">-->
<!--          <el-tooltip-->
<!--              v-if="scope.row.state == 3 && scope.row.message !=''"-->
<!--              class="box-item"-->
<!--              effect="dark"-->
<!--              :content="scope.row.message"-->
<!--              placement="top"-->
<!--          >-->
<!--            <span>审批不通过</span>-->
<!--          </el-tooltip>-->
<!--          <span v-else>{{scope.row.state == 0?'待提交':scope.row.state == 1?'待审核':scope.row.state == 2?'审批通过':'审批不通过'}}</span>-->
<!--        </template>-->
<!--      </el-table-column>-->
      <el-table-column label="创建时间" prop="createTime" align="center" width="180" />
<!--      <el-table-column label="状态" prop="status" align="center" >-->

<!--        <template #default="scope" v-if="data.isAdmin">-->
<!--          <el-switch-->
<!--              v-if="scope.row.state == 2"-->
<!--              v-model="scope.row.status"-->
<!--              :active-value="0"-->
<!--              :inactive-value="1"-->
<!--              inline-prompt-->
<!--              active-text="正常"-->
<!--              inactive-text="停用"-->
<!--              @change="switchStatus($event,scope.row)"-->
<!--          />-->
<!--          <span v-else>&#45;&#45;</span>-->
<!--        </template>-->
<!--        <template #default="scope" v-else>-->
<!--          <span v-if="scope.row.state == 2">{{scope.row.status == 1? '停用' : '正常'}}</span>-->
<!--          <span v-else>&#45;&#45;</span>-->
<!--        </template>-->
<!--      </el-table-column>-->
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width" width="240">
        <template #default="scope">
          <div v-if="data.isAdmin || data.userType == 6">
            <div v-if="scope.row.state !== 3">
              <el-button link type="primary" v-if="scope.row.state == 1" @click="openApprove(scope.row)">审核</el-button>
              <el-button link type="primary" @click="openDialog('edit',scope.row)">编辑</el-button>
              <el-button link type="primary" @click="toChapters(scope.row)">添加课程资源</el-button>
              <el-button link type="danger" @click="handleDelete(scope.row)">删除</el-button>
            </div>
            <div v-else><el-button link type="primary" @click="toChapters(scope.row)">章节</el-button></div>
          </div>
          <div v-else-if="!data.isAdmin">
            <div v-if="scope.row.state !== 2">
              <el-button link type="primary" v-if="scope.row.state == 0 || scope.row.state == 3" @click="submitApprove(scope.row)">提交审核</el-button>
              <el-button link type="primary" v-if="scope.row.state == 1" @click="submitApprove(scope.row)">取消审核</el-button>
              <el-button link type="primary" v-if="scope.row.state !== 1" @click="openDialog('edit',scope.row)" v-hasPermi="['courseManage:list:edit']">编辑</el-button>
              <el-button link type="primary"  @click="toChapters(scope.row)">添加课程资源</el-button>
              <el-button link type="danger" v-if="scope.row.state !== 1" @click="handleDelete(scope.row)" v-hasPermi="['courseManage:list:del']">删除</el-button>
            </div>
            <div v-else>
              <el-button link type="primary"  @click="toChapters(scope.row)">章节</el-button>
            </div>

          </div>
<!--          <div v-if="scope.row.state == 2">-->
<!--            <div v-if="data.isAdmin">-->
<!--              <el-button link type="primary" @click="openDialog('edit',scope.row)">编辑</el-button>-->
<!--              <el-button link type="primary" @click="toChapters(scope.row)">章节</el-button>-->
<!--              <el-button link type="danger" @click="handleDelete(scope.row)">删除</el-button>-->
<!--            </div>-->
<!--            <div v-else><el-button link type="primary" @click="toChapters(scope.row)">章节</el-button></div>-->
<!--          </div>-->
<!--          <div v-else-if="scope.row.state == 1" >-->
<!--              <el-button link type="primary" @click="openDialog('edit',scope.row)">编辑</el-button>-->
<!--              <el-button link type="primary" v-if="data.isAdmin" @click="openApprove(scope.row)">审核</el-button>-->
<!--            <el-button link type="primary" @click="toChapters(scope.row)">章节</el-button>-->
<!--              <el-button link type="danger" @click="handleDelete(scope.row)">删除</el-button>-->
<!--          </div>-->
<!--          <div v-else-if="scope.row.state == 3" >-->
<!--            <div v-if="data.isAdmin">&#45;&#45;</div>-->
<!--            <div v-else>-->
<!--              <el-button link type="primary" @click="openDialog('edit',scope.row)">编辑</el-button>-->
<!--              <el-button link type="primary" @click="submitApprove(scope.row)">提交审核</el-button>-->
<!--              <el-button link type="primary" @click="toChapters(scope.row)">章节</el-button>-->
<!--              <el-button link type="danger" @click="handleDelete(scope.row)">删除</el-button>-->
<!--            </div>-->
<!--          </div>-->
        </template>
      </el-table-column>
    </el-table>

    <pagination
        v-show="total > 0"
        :total="total"
        v-model:page="queryParams.pageNum"
        v-model:limit="queryParams.pageSize"
        @pagination="getList"
    />
    <course-manage-dialog ref="dialogRef" @getList=getList></course-manage-dialog>
    <el-dialog v-model="data.appDialog" title="审批课程" width="30%" center align-center>
      <el-form>
        <el-form-item label="审批课程：">
          <el-radio-group v-model="data.appoveForm.state" style="width: 100%">
            <el-radio :label="2" size="large" border>通过</el-radio>
            <el-radio :label="3" size="large" border>驳回</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="审批意见：" v-if="data.appoveForm.state == 3">
          <el-input v-model="data.appoveForm.message"  type="textarea"  maxlength="50" show-word-limit placeholder="请输入审批意见"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
            <span class="dialog-footer">
              <el-button @click="data.appDialog = false">取消</el-button>
              <el-button type="primary" @click="confirmApproval">确认</el-button>
            </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import {getCurrentInstance, onMounted, onUnmounted, reactive, ref, toRefs} from "vue";

import {ElMessage, ElMessageBox} from "element-plus";
import {delCompany, getCompany} from "@/api/onlineEducation/company";
import courseManageDialog from  './components/courseManageDialog.vue'
import {delBanner, getBanner} from "@/api/onlineEducation/banner";
import {useRoute, useRouter} from 'vue-router'
import Cookies from "js-cookie";
import {changeCourseStatus, delCourse, doCourse, getCourse} from "@/api/onlineEducation/courseManage";
const { proxy } = getCurrentInstance();
const router = useRouter()
const loading = ref(false);
const dialogRef = ref();
const route = useRoute()
const data = reactive({
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    name: '',
    state: null
  },
  total: 0,
  dataList: [],
  isAdmin: false,
  appDialog: false,
  appoveForm: {
    id: null,
    state: null,
    message: ''
  },
  stateList: [
    {
      id: 0,
      name: '待提交'
    },
    {
      id: 1,
      name: '待审核'
    },
    {
      id: 2,
      name: '审批通过'
    },
    {
      id: 3,
      name: '审批不通过'
    },
  ],
  userType: null
});

const { queryParams, total, dataList } = toRefs(data);

onMounted(async ()=>{
  if(route.query.val){
    const val = JSON.parse(route.query.val)
    if(val){
      data.queryParams.pageNum = val.pageNum;
      data.queryParams.pageSize = val.pageSize;
    }
  }
  const userInfo = JSON.parse(Cookies.get('userInfo'))
  console.log("userInfo",userInfo)
  data.userType = userInfo.userType
  if(userInfo.userType === 0){
    data.isAdmin = true;
  }else {
    data.isAdmin = false;
  }
  await getList()
})

onUnmounted(()=>{

})

const getList = async () => {
  loading.value = true
  const res = await getCourse(data.queryParams)
  if(res.code == 200){
    data.dataList = res.data.list.map(item => {
      return {
        ...item,
        logo: item.logo ?[import.meta.env.VITE_APP_BASE_API + "/" +  item.logo] : [],
        companyName: item.companyName ? item.companyName : '公开课'
      }
    })
    console.log("ddd",data.dataList)
    data.total = res.data.total
  }else{
    ElMessage.warning(res.message)
  }
  loading.value = false
}

const openDialog = (type, value) => {
  dialogRef.value.openDialog(type, value);
}

/** 重置新增的表单以及其他数据  */
function reset() {
  data.queryParams = {
    pageNum: 1,
    pageSize: 10,
    name: '',
    state: null
  }
  getList()
}
const handleDelete = (val) => {
  ElMessageBox.confirm(
      '确定删除此条数据？',
      '提示',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
      .then( async() => {
        const res = await delCourse(val.id)
        if(res.code == 200){
          ElMessage.success('数据删除成功')
          await getList()
        }else{
          ElMessage.warning(res.message)
        }
      })
}
const switchStatus = (e,val) => {
  ElMessageBox.confirm(
      '确定修改该课程当前状态？',
      '提示',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
      .then( async() => {
        const res = await changeCourseStatus({id: val.id,status: e})
        if(res.code == 200){
          ElMessage.success('状态修改成功')
          await getList()
        }else{
          ElMessage.warning(res.message)
        }
      })
      .catch(() => {
        getList()
      })

}
const openApprove  = (val) => {
  data.appoveForm = {
    id: null,
    state: null,
    message: ''
  }
  data.appoveForm.id = val.id
  data.appDialog = true
}
const confirmApproval = async () =>{
  if(data.appoveForm.state !== null){
    const res = await doCourse(data.appoveForm)
    if(res.code == 200){
      ElMessage.success('审批成功')
      await getList()
      data.appDialog = false
    }else{
      ElMessage.warning(res.message)
    }
  }
}
const submitApprove = async (val) => {
  let param = {
    companyId: val.companyId,
    id: val.id,
    state: null
  }
  //取消审批
  if(val.state == 1){
    param.state = 0
  }else {
    param.state = 1
  }
  const res = await doCourse(param)
  if(res.code == 200){
    ElMessage.success('操作成功')
    await getList()
  }else{
    ElMessage.warning(res.message)
  }
}
const toChapters = (val) => {
  val.pageNum = data.queryParams.pageNum;
  val.pageSize = data.queryParams.pageSize
  const v = JSON.stringify(val)
  router.push({ path: "/chapters", query: { val: v } });
}

</script>
