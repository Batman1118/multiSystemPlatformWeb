<template>
  <div class="notice">
    <el-dialog
        v-model="dialogVisible"
        :title="state.title"
        width="50%"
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
        <el-row>
          <el-col :span="12">
            <el-form-item label="设备名称:" prop="deviceName">
<!--              <el-input v-model.trim="state.form.deviceName" :readonly="state.title =='查看'"></el-input>-->
              <el-select clearable v-model="state.form.deviceName" :disabled="state.title =='查看'" filterable placeholder="设备名称" style="width: 100%" @change="getDeviceInfo()">
                <el-option
                    v-for="item in state.deviceList"
                    :key="item.id"
                    :label="item.deviceName"
                    :value="item.deviceName"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="设备编号:" prop="deviceNumber">
              <el-input v-model.trim="state.form.deviceNumber" :readonly="state.title =='查看'"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="校准日期:" prop="calibrationTime">
              <el-date-picker
                  v-model="state.form.calibrationTime"
                  type="date"
                  value-format="YYYY-MM-DD"
                  placeholder="请选择校准日期"
                  :disabled="state.title =='查看'"
                  style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="校准证书编号:" prop="calibrationNumber">
              <el-input v-model.trim="state.form.calibrationNumber" :readonly="state.title =='查看'"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="校准人:" prop="calibrationCompany">
          <el-input v-model.trim="state.form.calibrationCompany" :readonly="state.title =='查看'"></el-input>
        </el-form-item>
        <el-form-item label="校准结果确认:" prop="calibrationResult">
          <el-radio-group v-model="state.form.calibrationResult" :disabled="state.title =='查看'">
            <el-radio :label="1">满足使用要求</el-radio>
            <el-radio :label="2">不满足使用要求</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-row>
          <el-col :span="12">
            <el-form-item label="确认人:" prop="confirmUser">
<!--              <el-select clearable v-model="state.form.establishmentId" :disabled="state.title =='查看'" filterable placeholder="编制" style="width: 100%">-->
<!--                <el-option-->
<!--                    v-for="item in state.userList"-->
<!--                    :key="item.userId"-->
<!--                    :label="item.name"-->
<!--                    :value="item.userId"-->
<!--                />-->
<!--              </el-select>-->
              <el-input v-model.trim="state.form.confirmUser" :readonly="state.title =='查看'" style="width: 100%"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="日期:" prop="confirmTime">
              <el-date-picker
                  :disabled="state.title =='查看'"
                  v-model="state.form.confirmTime"
                  type="date"
                  placeholder="请选择日期"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="管理人员:" prop="executiveUser">
<!--              <el-select clearable v-model="state.form.executiveUser" :disabled="state.title =='查看'" filterable placeholder="编制" style="width: 100%">-->
<!--                <el-option-->
<!--                    v-for="item in state.userList"-->
<!--                    :key="item.userId"-->
<!--                    :label="item.name"-->
<!--                    :value="item.userId"-->
<!--                />-->
<!--              </el-select>-->
              <el-input v-model.trim="state.form.executiveUser" :readonly="state.title =='查看'" style="width: 100%"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="日期:" prop="executiveTime">
              <el-date-picker
                  :disabled="state.title =='查看'"
                  v-model="state.form.executiveTime"
                  type="date"
                  placeholder="请选择日期"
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
import {Base64} from "js-base64"
import {getToken} from "@/utils/auth";
import {
  addInternalAuditCheck, getInternalAuditCheckInfo,
  updateInternalAuditCheck
} from "@/api/innerReview/meetingReview";
import {getDepart} from "@/api/orgStructure/depart";
import {listUser} from "@/api/system/user";
import {getMaintenanceRecordDetail, getStandingBookList, updateMaintenanceRecord} from "@/api/infrastructureMng/ledger";
import {
  getAnnualVerificationPlanDetail,
  getAnnualVerificationPlanList,
  saveCalibrationMonitoringEquipment
} from "@/api/assetManage/assetMng";

const emit = defineEmits(["getList"]);
const dialogVisible = ref(false)
const superRef = ref()

const state = reactive({
  title: '',
  form: {
    id: null,
    companyId: null,
    deviceName: '',
    deviceNumber: '',
    calibrationTime: '',
    calibrationNumber: '',
    calibrationCompany: '',
    calibrationResult: null,
    confirmUser: '',
    confirmTime: '',
    executiveUser: '',
    executiveTime: ''
  },
  formRules:{
    companyId: [{ required: true, message: '请选择企业', trigger: 'blur' }],
    deviceName: [{ required: true, message: '请填写设备名称', trigger: 'blur' }],
    deviceNumber: [{ required: true, message: '请填写设备编号',  trigger: 'blur' }],
    calibrationTime: [{ required: true, message: '请选择校准日期',  trigger: 'blur' }],
    calibrationNumber: [{ required: true, message: '请填写校准证书编号',  trigger: 'blur' }],
    calibrationCompany: [{ required: true, message: '请填写校准人',  trigger: 'blur' }],
    calibrationResult: [{ required: true, message: '请选择校准结果',  trigger: 'blur' }],
    confirmUser: [{ required: true, message: '请填写确认人',  trigger: 'blur' }],
    confirmTime: [{ required: true, message: '请选择日期',  trigger: 'blur' }],
    executiveUser: [{ required: true, message: '请填写管理人员',  trigger: 'blur' }],
    executiveTime: [{ required: true, message: '请选择日期',  trigger: 'blur' }]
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
    Object.keys(state.form).forEach(key => {
      if (key in value) {
        state.form[key] = value[key]
      }
    })
  }
  dialogVisible.value = true
}

const getDeviceList = async (companyId) => {
  const res = await getAnnualVerificationPlanList({pageNum: 1, pageSize: 9999, companyId})
  if(res.code == 200){
    if(Array.isArray(res.data.list) && res.data.list.length>0){
      const re = await getAnnualVerificationPlanDetail({id: res.data.list[0].id})
      if(re.code == 200){
        if(re.data && Array.isArray(re.data.annualVerificationDevices)){
          state.deviceList = re.data.annualVerificationDevices
        }
      }
    }
  }else{
    ElMessage.warning(res.message)
  }
}

const getDeviceInfo = ()=>{
  const foundNode = state.deviceList.find(i=>i.deviceName == state.form.deviceName)
  state.form = {
    ...state.form,
    deviceName: foundNode.deviceName,
    deviceNumber: foundNode.deviceNumber,
    calibrationTime: foundNode.nextCalibrationTime.substring(0,10),
    calibrationNumber: foundNode.certificateName,
    calibrationCompany: foundNode.calibrationUser
  }
}

const onSubmit = async () => {
  const valid = await superRef.value.validate()
  if(valid){
    const data = JSON.parse(JSON.stringify(state.form))
    if(state.title == '新增'){
      delete data.id
      const res = await saveCalibrationMonitoringEquipment(data)
      if(res.code == 200){
        ElMessage.success(res.message)
        emit('getList')
        handleClose()
        dialogVisible.value = false;
      }else{
        ElMessage.warning(res.message)
      }
    }else{
      const res = await saveCalibrationMonitoringEquipment(data)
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

const getDeptList = async ()=>{
  state.form.deviceName = ''
  state.form.deviceNumber = ''
  state.form.calibrationTime = ''
  state.form.calibrationNumber = ''
  state.form.calibrationCompany = ''
  await getUserList(state.form.companyId)
  await getDeviceList(state.form.companyId)
}

const getUserList = async (companyId)=> {
  const res = await listUser({pageIndex: 1,pageSize: 999, companyId: companyId})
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
    deviceName: '',
    deviceNumber: '',
    calibrationTime: '',
    calibrationNumber: '',
    calibrationCompany: '',
    calibrationResult: null,
    confirmUser: '',
    confirmTime: '',
    executiveUser: '',
    executiveTime: ''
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
