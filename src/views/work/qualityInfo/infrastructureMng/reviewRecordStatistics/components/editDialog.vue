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
        <el-form-item v-if="state.isAdmin" label="企业:" prop="companyId">
          <el-select v-model="state.form.companyId" placeholder="请选择" :disabled="state.title =='查看'" clearable @change="getDeptList">
            <el-option
                v-for="item in state.companyList"
                :key="item.id"
                :label="item.name"
                :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-row>
          <el-col :span="8">
            <el-form-item label="制定日期:" prop="enactmentDate">
              <el-date-picker
                  v-model="state.form.enactmentDate"
                  type="date"
                  value-format="YYYY-MM-DD"
                  placeholder="请选择日期"
                  :disabled="state.title =='查看'"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="修订日期:" prop="revisionDate">
              <el-date-picker
                  v-model="state.form.revisionDate"
                  type="date"
                  value-format="YYYY-MM-DD"
                  placeholder="请选择日期"
                  :disabled="state.title =='查看'"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="表单编号:" prop="number">
              <el-input v-model.trim="state.form.number" :readonly="state.title =='查看'"></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item label="设备属性:" prop="annualMaintenanceEvaluateDeviceList">
          <el-button
              type="primary"
              plain
              icon="Plus"
              @click="addLine"
              style="margin-bottom: 10px"
          >新增</el-button>
        </el-form-item>
        <el-table :data="state.form.annualMaintenanceEvaluateDeviceList" class="customedTable" :border="true">
          <el-table-column label="序号" type="index" width="80" align="center">
          </el-table-column>
          <el-table-column label="设备名称" prop="deviceName" align="center">
            <template #default="scope">
<!--              <el-input-->
<!--                  v-model.trim="scope.row.deviceName"-->
<!--                  size="large"-->
<!--                  type="textarea"-->
<!--                  style="width: 100%;"-->
<!--                  clearable-->
<!--                  :readonly="state.title =='查看'"-->
<!--              >-->
<!--              </el-input>-->

              <el-select clearable v-model="scope.row.deviceName" :disabled="state.title =='查看'" filterable placeholder="设备名称" style="width: 100%" @change="getDeviceInfo(scope.row.deviceName,scope.$index)">
                <el-option
                    v-for="item in state.deviceList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.name"
                />
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label="设备编号" prop="deviceNumber" align="center">
            <template #default="scope">
              <el-input
                  v-model.trim="scope.row.deviceNumber"
                  size="large"
                  type="textarea"
                  style="width: 100%;"
                  clearable
                  readonly
              >
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="型号" prop="model" align="center">
            <template #default="scope">
              <el-input
                  v-model.trim="scope.row.model"
                  size="large"
                  type="textarea"
                  style="width: 100%;"
                  clearable
                  readonly
              >
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="地点" prop="location" align="center">
            <template #default="scope">
              <el-input
                  v-model.trim="scope.row.location"
                  size="large"
                  type="textarea"
                  style="width: 100%;"
                  clearable
                  :readonly="state.title =='查看'"
              >
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="使用人" prop="useUser" align="center">
            <template #default="scope">
              <el-input
                  v-model.trim="scope.row.useUser"
                  size="large"
                  type="textarea"
                  style="width: 100%;"
                  clearable
                  readonly
              >
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="设备使用部门" prop="deptName" align="center">
            <template #default="scope">
              <el-input
                  v-model.trim="scope.row.deptName"
                  size="large"
                  type="textarea"
                  style="width: 100%;"
                  clearable
                  readonly
              >
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="抽查结果" prop="resultType" align="center">
            <template #default="scope">
              <el-select v-model="scope.row.resultType" :disabled="state.title =='查看'" placeholder="请选择" clearable>
                <el-option key="1" label="完好" :value="1"></el-option>
                <el-option key="2" label="需整改" :value="2"></el-option>
                <el-option key="3" label="报废" :value="3"></el-option>
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label="操作" align="center" width="70">
            <template #default="scope">
              <el-button link type="danger" @click="handleDelete(scope.$index)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-form-item label="编制:" prop="establishmentId">
          <el-select clearable v-model="state.form.establishmentId" :disabled="state.title =='查看'" filterable placeholder="编制" style="width: 100%">
            <el-option
                v-for="item in state.userList"
                :key="item.userId"
                :label="item.name"
                :value="item.userId"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="审核:" prop="processId">
          <el-select clearable v-model="state.form.processId" :disabled="state.title =='查看'" filterable placeholder="审核" style="width: 100%">
            <el-option
                v-for="item in state.userList"
                :key="item.userId"
                :label="item.name"
                :value="item.userId"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="批准:" prop="approvalId">
          <el-select clearable v-model="state.form.approvalId" :disabled="state.title =='查看'" filterable placeholder="批准" style="width: 100%">
            <el-option
                v-for="item in state.userList"
                :key="item.userId"
                :label="item.name"
                :value="item.userId"
            />
          </el-select>
        </el-form-item>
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
  getMaintenanceEvaluateDetail, getStandingBookList
} from "@/api/infrastructureMng/ledger";

import {listUser} from "@/api/system/user";

const emit = defineEmits(["getList"]);
const dialogVisible = ref(false)
const superRef = ref()
const checkList = (rule, value, callback) => {
  if (state.form.annualMaintenanceEvaluateDeviceList.length == 0) {
    callback(new Error('设备属性不可为空'))
  } else {
    callback()
  }
}
const state = reactive({
  title: '',
  form: {
    id: null,
    companyId: null,
    enactmentDate: '',
    revisionDate: '',
    number: '',
    annualMaintenanceEvaluateDeviceList: [],
    establishmentId: null,
    establishmentName: '',
    processId: null,
    processName: '',
    approvalId: null,
    approvalName: '',
    evaluateDeviceIds: [],
    name: ''
  },
  oldDeviceList: [],
  formRules:{
    companyId: [{ required: true, message: '请选择企业', trigger: 'blur' }],
    enactmentDate: [{ required: true, message: '请选择指定日期', trigger: 'blur' }],
    revisionDate: [{ required: true, message: '请选择修订日期', trigger: 'blur' }],
    number: [{ required: true, message: '请填写编号',  trigger: 'blur' }],
    annualMaintenanceEvaluateDeviceList: [{ required: true, validator: checkList, trigger: 'blur' }],
    establishmentId: [{ required: true, message: '请选择编制人', trigger: 'blur' }],
    processId: [{ required: true, message: '请选择审核人', trigger: 'blur' }],
    approvalId: [{ required: true, message: '请选择批准人', trigger: 'blur' }]
  },
  isAdmin: false,
  companyList: [],
  userList: [],
  deviceList: []
})
onMounted(() => {

});

const openDialog = async (type, value,companyId, isAdmin, companyList) => {
  state.isAdmin = isAdmin
  if(isAdmin){
    state.companyList = companyList
  }
  await getUserList(companyId)
  await getDeviceList(companyId)
  state.title = type === 'add' ? '新增' : type ==='edit' ? '编辑' : '查看'
  state.form.companyId = companyId
  if(state.title == '编辑'||state.title == '查看'){
    await getInfo(value.id)
  }
  dialogVisible.value = true
}

const addLine = () => {
  const obj = {
    id: null,
    annualMaintenanceEvaluateId: null,
    deviceNumber: '',
    deviceName: '',
    model: '',
    location: '',
    useUser: '',
    deptName: '',
    resultType: null
  }
  state.form.annualMaintenanceEvaluateDeviceList.push(obj);
}

const handleDelete = (i) =>{
  state.form.annualMaintenanceEvaluateDeviceList = state.form.annualMaintenanceEvaluateDeviceList.filter((item,index) => index != i)
}

const getDeviceList = async (companyId) => {
  const res = await getStandingBookList({pageNum: 1, pageSize: 999, companyId: companyId})
  if(res.code == 200){
    state.deviceList = res.data.list || []
  }else{
    ElMessage.warning(res.message)
  }
}

const getDeviceInfo = (name,index)=>{
  const foundNode = state.deviceList.find(i=>i.name == name)
  state.form.annualMaintenanceEvaluateDeviceList[index] = {
    ...state.form.annualMaintenanceEvaluateDeviceList[index],
    deviceNumber: foundNode.number,
    deviceName: foundNode.name,
    model: foundNode.model,
    location: foundNode.location,
    useUser: foundNode.personResponsibleName,
    deptName: foundNode.deptName,
    resultType: foundNode.status
  }
}

const onSubmit = async () => {
  const valid = await superRef.value.validate();
  if(valid){
    const data = JSON.parse(JSON.stringify(state.form))
    data.evaluateDeviceIds = state.oldDeviceList.filter(i =>!data.annualMaintenanceEvaluateDeviceList.some(item=>item.id == i.id)).map(i=>i.id)
    data.establishmentName = state.userList.find(i=>i.userId == data.establishmentId)?.name
    data.processName = state.userList.find(i=>i.userId == data.processId)?.name
    data.approvalName = state.userList.find(i=>i.userId == data.approvalId)?.name
    data.name = data.enactmentDate + '设备完好性评价记录及完好率统计表'
    if(state.title == '新增'){
      delete data.id
      const res = await updateMaintenanceEvaluate(data)
      if(res.code == 200){
        ElMessage.success(res.message)
        emit('getList')
        handleClose()
        dialogVisible.value = false;
      }else{
        ElMessage.warning(res.message)
      }
    }else{
      const res = await updateMaintenanceEvaluate(data)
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
  const res = await getMaintenanceEvaluateDetail({id: id})
  if(res.code == 200){
    Object.keys(state.form).forEach(key => {
      if (key in res.data) {
        state.form[key] = res.data[key]
      }
    })
    state.form.annualMaintenanceEvaluateDeviceList = res.data.annualMaintenanceEvaluateDeviceList?.map(item=>{
      return {
        id: item.id,
        annualMaintenanceEvaluateId: item.annualMaintenanceEvaluateId,
        deviceNumber: item.deviceNumber,
        deviceName: item.deviceName,
        model: item.model,
        location: item.location,
        useUser: item.useUser,
        deptName: item.deptName,
        resultType: item.resultType
      }
    })
    state.oldDeviceList = state.form.annualMaintenanceEvaluateDeviceList
  }else{
    ElMessage.warning(res.message)
  }
}

const getDeptList = async ()=>{
  state.form.establishmentId = null
  state.form.processId = null
  state.form.approvalId = null
  state.form.annualMaintenanceEvaluateDeviceList = []
  await getUserList(state.form.companyId)
  await getDeviceList(state.form.companyId)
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
    enactmentDate: '',
    revisionDate: '',
    number: '',
    annualMaintenanceEvaluateDeviceList: [],
    establishmentId: null,
    establishmentName: '',
    processId: null,
    processName: '',
    approvalId: null,
    approvalName: '',
    evaluateDeviceIds: [],
    name: ''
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
