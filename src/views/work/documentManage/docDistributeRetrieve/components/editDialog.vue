<template>
  <div class="notice">
    <el-dialog
        v-model="dialogVisible"
        :title="state.title"
        width="75%"
        :before-close="handleClose"
        :close-on-press-escape="false"
        :close-on-click-modal="false"
    >
      <el-form :model="state.form" size="default" ref="superRef" :rules="state.formRules" label-width="150px" >
        <el-form-item v-if="state.isAdmin" label="单位:" prop="companyId">
          <el-select v-model="state.form.companyId" placeholder="请选择" :disabled="state.title =='查看'" clearable @change="getDeptList">
            <el-option
                v-for="item in state.companyList"
                :key="item.id"
                :label="item.name"
                :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="记录名称:" prop="name">
          <el-input v-model.trim="state.form.name" :readonly="state.title =='查看'"></el-input>
        </el-form-item>
        <el-form-item label="文件发放回收记录:" prop="documentDistributionCollectionRecordList">
          <el-button
              type="primary"
              plain
              icon="Plus"
              @click="addLine"
              style="margin-bottom: 10px"
              v-if="state.title !='查看'"
          >新增</el-button>
        </el-form-item>
        <el-table :data="state.form.documentDistributionCollectionRecordList" class="customedTable" :border="true">
          <el-table-column label="序号" type="index" width="80" align="center">
          </el-table-column>
          <el-table-column label="文件名称" prop="fileName" align="center">
            <template #default="scope">
<!--              <el-input-->
<!--                  v-model.trim="scope.row.fileName"-->
<!--                  size="large"-->
<!--                  type="textarea"-->
<!--                  style="width: 100%;"-->
<!--                  clearable-->
<!--                  :readonly="state.title =='查看'"-->
<!--              >-->
<!--              </el-input>-->
              <el-select
                  clearable
                  v-model="scope.row.fileName"
                  :disabled="state.title =='查看'"
                  filterable
                  placeholder="选择文件"
                  style="width: 100%"
              >
                <el-option
                    v-for="item in state.fileNameList"
                    :key="item.fileName"
                    :label="item.fileName"
                    :value="item.fileName"
                />
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label="编号" prop="number" align="center">
            <template #default="scope">
              <el-input
                  v-model.trim="scope.row.number"
                  size="large"
                  type="textarea"
                  style="width: 100%;"
                  clearable
                  :readonly="state.title =='查看'"
              >
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="发放记录" align="center">
            <el-table-column label="部门" prop="distributionDeptName" align="center">
              <template #default="scope">
<!--                <el-input-->
<!--                    v-model.trim="scope.row.distributionDeptName"-->
<!--                    size="large"-->
<!--                    type="textarea"-->
<!--                    style="width: 100%;"-->
<!--                    clearable-->
<!--                    :readonly="state.title =='查看'"-->
<!--                >-->
<!--                </el-input>-->
                <el-select
                    clearable
                    v-model="scope.row.distributionDeptName"
                    :disabled="state.title =='查看'"
                    filterable
                    placeholder="选择部门"
                    style="width: 100%"
                >
                  <el-option
                      v-for="item in state.deptList"
                      :key="item.deptName"
                      :label="item.deptName"
                      :value="item.deptName"
                  />
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label="签收" prop="distributionSign" align="center">
              <template #default="scope">
                <el-input
                    v-model.trim="scope.row.distributionSign"
                    size="large"
                    type="textarea"
                    style="width: 100%;"
                    clearable
                    :readonly="state.title =='查看'"
                >
                </el-input>
              </template>
            </el-table-column>
            <el-table-column label="日期" prop="distributionDate" align="center">
              <template #default="scope">
                <el-date-picker
                    v-model="scope.row.distributionDate"
                    type="date"
                    value-format="YYYY-MM-DD"
                    placeholder="请选择日期"
                    :disabled="state.title =='查看'"
                />
              </template>
            </el-table-column>
            <el-table-column label="份数" prop="distributionNum" align="center">
              <template #default="scope">
                <el-input
                    v-model.trim="scope.row.distributionNum"
                    size="large"
                    type="textarea"
                    style="width: 100%;"
                    clearable
                    :readonly="state.title =='查看'"
                >
                </el-input>
              </template>
            </el-table-column>
          </el-table-column>
          <el-table-column label="回收记录" align="center">
            <el-table-column label="部门" prop="collectionDeptName" align="center">
              <template #default="scope">
<!--                <el-input-->
<!--                    v-model.trim="scope.row.collectionDeptName"-->
<!--                    size="large"-->
<!--                    type="textarea"-->
<!--                    style="width: 100%;"-->
<!--                    clearable-->
<!--                    :readonly="state.title =='查看'"-->
<!--                >-->
<!--                </el-input>-->
                <el-select
                    clearable
                    v-model="scope.row.collectionDeptName"
                    :disabled="state.title =='查看'"
                    filterable
                    placeholder="选择部门"
                    style="width: 100%"
                >
                  <el-option
                      v-for="item in state.deptList"
                      :key="item.deptName"
                      :label="item.deptName"
                      :value="item.deptName"
                  />
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label="签回" prop="collectionSign" align="center">
              <template #default="scope">
                <el-input
                    v-model.trim="scope.row.collectionSign"
                    size="large"
                    type="textarea"
                    style="width: 100%;"
                    clearable
                    :readonly="state.title =='查看'"
                >
                </el-input>
              </template>
            </el-table-column>
            <el-table-column label="日期" prop="collectionDate" align="center">
              <template #default="scope">
                <el-date-picker
                    v-model="scope.row.collectionDate"
                    type="date"
                    value-format="YYYY-MM-DD"
                    placeholder="请选择日期"
                    :disabled="state.title =='查看'"
                />
              </template>
            </el-table-column>
            <el-table-column label="份数" prop="collectionNum" align="center">
              <template #default="scope">
                <el-input
                    v-model.trim="scope.row.collectionNum"
                    size="large"
                    type="textarea"
                    style="width: 100%;"
                    clearable
                    :readonly="state.title =='查看'"
                >
                </el-input>
              </template>
            </el-table-column>
          </el-table-column>
          <el-table-column label="备注/版本" prop="remark" align="center">
            <template #default="scope">
              <el-input
                  v-model.trim="scope.row.remark"
                  size="large"
                  type="textarea"
                  style="width: 100%;"
                  clearable
                  :readonly="state.title =='查看'"
              >
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="操作" align="center" width="70" v-if="state.title !='查看'">
            <template #default="scope">
              <el-button link type="danger" @click="handleDelete(scope.$index)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-row>
          <el-col :span="12">
            <el-form-item label="制表:" prop="tabulationId">
              <el-select clearable v-model="state.form.tabulationId" :disabled="state.title =='查看'" filterable placeholder="编制" style="width: 100%">
                <el-option
                    v-for="item in state.userList"
                    :key="item.userId"
                    :label="item.name"
                    :value="item.userId"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="日期:" prop="tabulationDate">
              <el-date-picker
                  v-model="state.form.tabulationDate"
                  type="date"
                  value-format="YYYY-MM-DD"
                  placeholder="请选择日期"
                  :disabled="state.title =='查看'"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer v-if="state.title !='查看'">
        <span class="dialog-footer">
            <el-button @click="handleClose" size="default">取 消</el-button>
            <el-button type="primary"  @click="onSubmit" size="default" v-preReClick>确认</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>
<script setup>
import {reactive, ref, toRefs, defineEmits, nextTick, onMounted} from 'vue'
import {ElMessage} from "element-plus";
import {getToken} from "@/utils/auth";
import {
  updateMaintenanceEvaluate,
  getMaintenanceEvaluateDetail
} from "@/api/infrastructureMng/ledger";

import {listUser} from "@/api/system/user";
import {getDocDistributeCollectDetail, saveDocDistributeCollect} from "@/api/documentManage";
import {getDepart, getSysClause} from "@/api/orgStructure/depart";
import {getStandardQuality, getStandardTemp} from "@/api/standardSys/standardSys";

const emit = defineEmits(["getList"]);
const dialogVisible = ref(false)
const superRef = ref()
const checkList = (rule, value, callback) => {
  if (state.form.documentDistributionCollectionRecordList.length == 0) {
    callback(new Error('文件发放回收记录不可为空'))
  } else {
    callback()
  }
}
const state = reactive({
  title: '',
  form: {
    id: null,
    companyId: null,
    name: '',
    documentDistributionCollectionRecordList: [],
    deleteIds: [],
    tabulationId: null,
    tabulationName: '',
    tabulationDate: ''
  },
  oldDeviceList: [],
  formRules:{
    companyId: [{ required: true, message: '请选择企业', trigger: 'blur' }],
    name: [{ required: true, message: '请填写名称', trigger: 'blur' }],
    tabulationId: [{ required: true, message: '请选择制表人', trigger: 'blur' }],
    tabulationDate: [{ required: true, message: '请选择制表日期', trigger: 'blur' }],
  },
  isAdmin: false,
  companyList: [],
  userList: [],
  deptList: [],
  fileNameList: []
})
onMounted(() => {

});

const openDialog = async (type, value,companyId, isAdmin, companyList) => {
  state.isAdmin = isAdmin
  if(isAdmin){
    state.companyList = companyList
  }
  await getUserList(companyId)
  await getDepartList(companyId)
  await getFileList(companyId)
  state.title = type === 'add' ? '新增' : type ==='edit' ? '编辑' : '查看'
  state.form.companyId = companyId
  if(state.title == '编辑'||state.title == '查看'){
    await getInfo(value.id)
  }
  dialogVisible.value = true
}

const getFileList = async (companyId) => {
  let fileList1 = []
  let fileList2 = []
  const res1 = await getStandardQuality({
    pageNum: 1,
    pageSize: 999,
    companyId: companyId,
  })
  if(res1.code == 200){
    fileList1 = res1.data.data.map(item=>{
      return {
        ...item,
        fileName: item.qualityName
      }
    }) || []
  }else{
    ElMessage.warning(res1.message)
  }
  const res2 = await getStandardTemp({
    pageNum: 1,
    pageSize: 999,
    companyId: companyId,
    templateType: 4
  })
  if(res2.code == 200){
    fileList2 = res2.data.list.map(item=>{
      return {
        ...item,
        fileName: item.templateName
      }
    }) || []
  }else{
    ElMessage.warning(res2.message)
  }
  state.fileNameList = fileList1.concat(fileList2)
}

const getDepartList = async (companyId)=> {
  const params = {
    companyId: companyId
  }
  const res = await getDepart(params)
  if(res.code == 200){
    state.deptList = res.data
  }else{
    ElMessage.warning(res.message)
  }
}

const addLine = () => {
  const obj = {
    id: null,
    documentId: null,
    fileName: '',
    number: '',
    distributionDeptName: '',
    distributionSign: '',
    distributionDate: '',
    distributionNum: null,
    collectionDeptName: '',
    collectionSign: '',
    collectionDate: '',
    collectionNum: null,
    remark: ''
  }
  state.form.documentDistributionCollectionRecordList.push(obj);
}

const handleDelete = (i) =>{
  state.form.documentDistributionCollectionRecordList = state.form.documentDistributionCollectionRecordList.filter((item,index) => index != i)
}

const onSubmit = async () => {
  const valid = await superRef.value.validate();
  if(valid){
    const data = JSON.parse(JSON.stringify(state.form))
    data.deleteIds = state.oldDeviceList.filter(i =>!data.documentDistributionCollectionRecordList.some(item=>item.id == i.id)).map(i=>i.id)
    data.tabulationName = state.userList.find(i=>i.userId == data.tabulationId)?.name
    if(state.title == '新增'){
      delete data.id
      const res = await saveDocDistributeCollect(data)
      if(res.code == 200){
        ElMessage.success(res.message)
        emit('getList')
        handleClose()
        dialogVisible.value = false;
      }else{
        ElMessage.warning(res.message)
      }
    }else{
      const res = await saveDocDistributeCollect(data)
      if(res.code == 200){
        ElMessage.success(res.message)
        emit('getList')
        handleClose()
        dialogVisible.value = false;
      }else{
        ElMessage.warning(res.message)
      }
    }
  }
}

const getInfo = async (id)=> {
  const res = await getDocDistributeCollectDetail({id: id})
  if(res.code == 200){
    Object.keys(state.form).forEach(key => {
      if (key in res.data) {
        state.form[key] = res.data[key]
      }
    })
    state.form.documentDistributionCollectionRecordList = res.data.documentDistributionCollectionRecordList?.map(
        ({ id, documentId, fileName, number, distributionDeptName, distributionSign, distributionDate, distributionNum, collectionDeptName, collectionSign, collectionDate, collectionNum, remark}) => ({
          id, documentId, fileName, number, distributionDeptName, distributionSign, distributionDate, distributionNum, collectionDeptName, collectionSign, collectionDate, collectionNum, remark
        })
    )
    state.oldDeviceList = state.form.documentDistributionCollectionRecordList
  }else{
    ElMessage.warning(res.message)
  }
}

const getDeptList = async ()=>{
  state.form.tabulationId = null
  state.form.tabulationName = ''
  state.form.documentDistributionCollectionRecordList = []
  await getUserList(state.form.companyId)
  await getFileList(state.form.companyId)
}

const getUserList = async (companyId)=> {
  const res = await listUser({pageIndex: 1,pageSize: 999,companyId: companyId})
  if(res.code == 200){
    state.userList = res.data.list?res.data.list.map(item=>{
      const user = item.id
      const {id, ...data} = item
      return {
        ...data,
        userId: user
      }
    }):[]
  }else{
    ElMessage.warning(res.message)
  }
}

const handleClose = () => {
  state.form = {
    id: null,
    companyId: null,
    name: '',
    documentDistributionCollectionRecordList: [],
    deleteIds: [],
    tabulationId: null,
    tabulationName: '',
    tabulationDate: ''
  }
  superRef.value.clearValidate();
  superRef.value.resetFields()
  dialogVisible.value = false;
}

defineExpose({
  openDialog
});

</script>

<style scoped lang="scss">
.notice{
  :deep(.el-form .el-form-item__label) {
    font-size: 15px;
  }
  .file {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
<style lang="scss">
.customedTable{
  width: calc(100% - 150px);
  margin-left: 150px;
  margin-bottom: 30px;
  .el-table__cell{
    padding: 2px 0 !important;
    font-size: 14px !important;
  }
  .cell{
    padding: 0 2px !important;
    font-size: 14px !important;
  }
}
</style>
