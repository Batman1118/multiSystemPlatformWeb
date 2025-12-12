<template>
  <div class="notice">
    <el-dialog
        v-model="dialogVisible"
        :title="title"
        width="800px"
        :before-close="handleClose"
        :close-on-press-escape="false"
        :close-on-click-modal="false"
    >
      <el-form :model="state.form" size="default" ref="busRef" :rules="state.rules" label-position="left" label-width="135">
        <el-row :gutter="24">
          <el-col :span="12" v-if="state.isAdmin">
            <el-form-item label="单位名称:" prop="companyId">
              <el-select v-model="state.form.companyId" placeholder="请选择" filterable clearable style="width: 100%" :disabled="title == '查看' || title == '编辑' || !state.isAdmin" @change="selectValueCom">
                <el-option
                    v-for="item in state.companyList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="年份:" prop="year">
              <el-date-picker
                  style="width: 100%"
                  v-model="state.form.year"
                  type="year"
                  value-format="YYYY"
                  placeholder="请选择年份"
                  :disabled="title =='查看'"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="报告名称:" prop="reportName" >
              <el-input :disabled="title === '查看'" v-model="state.form.reportName" placeholder="报告名称"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="编号:" prop="number" >
              <el-input :disabled="title === '查看'" v-model="state.form.number" placeholder="编号"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="实施调查的部门:" prop="deptId" >
              <el-select v-model="state.form.deptId" style="width: 100%" placeholder="请选择" :disabled="title === '查看'" clearable>
                <el-option
                    v-for="item in state.deptList"
                    :key="item.deptId"
                    :label="item.deptName"
                    :value="item.deptId">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="调查结束日期:" prop="endTime" >
              <el-date-picker
                  style="width: 100%"
                  :disabled="title === '查看'"
                  v-model="state.form.endTime"
                  type="date"
                  placeholder="请选择"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <div style="text-align: center;font-weight: 600;font-size: 18px;margin-bottom: 15px">调查情况</div>
        <el-row :gutter="24">
          <el-col :span="8">
            <el-form-item label="问卷发放数:" prop="grantAmount" >
              <el-input :disabled="title === '查看'" v-model="state.form.grantAmount" placeholder="问卷发放数"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="问卷回收数:" prop="recycleAmount" >
              <el-input :disabled="title === '查看'" v-model="state.form.recycleAmount" placeholder="问卷回收数"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="回收率:" prop="recycleRate" >
              <el-input :disabled="title === '查看'" v-model="state.form.recycleRate" placeholder="回收率"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="8">
            <el-form-item label="检查的项目总数:" prop="checkAmount" >
              <el-input :disabled="title === '查看'" v-model="state.form.checkAmount" placeholder="检查的项目总数"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="今年项目覆盖率:" prop="yearRate" >
              <el-input :disabled="title === '查看'" v-model="state.form.yearRate" placeholder="今年项目覆盖率"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="以往项目覆盖率:" prop="ancientlyRate" >
              <el-input :disabled="title === '查看'" v-model="state.form.ancientlyRate" placeholder="以往项目覆盖率"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="8">
            <el-form-item label="在研项目顾客满意度:" prop="researchSatisficing" >
              <el-input :disabled="title === '查看'" v-model="state.form.researchSatisficing" placeholder="在研项目顾客满意度"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="交付项目顾客满意度:" prop="deliverySatisficing" >
              <el-input :disabled="title === '查看'" v-model="state.form.deliverySatisficing" placeholder="交付项目顾客满意度"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="总体顾客满意度:" prop="sumSatisficing" >
              <el-input :disabled="title === '查看'" v-model="state.form.sumSatisficing" placeholder="总体顾客满意度"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" style="margin-top: 15px">
          <el-col :span="24" >
            <span style="margin-left:8px;font-size: 15px;font-weight: 700;" >用户反馈的主要意见和建议:</span>
            <el-input style="margin-left:8px;margin-top: 5px" :disabled="title === '查看'" v-model="state.form.suggest" type="textarea" :rows="4"></el-input>
          </el-col>
        </el-row>
        <el-row :gutter="24" style="margin-top: 15px">
          <el-col :span="24">
            <el-form-item label="经办人:" prop="agentId" >
              <el-select clearable v-model="state.form.agentId" :disabled="title =='查看'" filterable  style="width: 240px">
                <el-option
                    v-for="item in state.peopleList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="部门领导:" prop="deptUser" >
              <el-select clearable v-model="state.form.deptUser" :disabled="title =='查看'" filterable  style="width: 240px">
                <el-option
                    v-for="item in state.peopleList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer v-if="title !== '查看'">
        <span class="dialog-footer">
            <el-button @click="handleClose" size="default">取 消</el-button>
            <el-button type="primary"  @click="onSubmit" size="default" v-preReClick>确认</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>
<script setup>
import {onMounted, reactive, ref, toRefs} from 'vue'
import Cookies from "js-cookie";
import {getCompany} from "@/api/onlineEducation/company";
import {ElMessage} from "element-plus";
import {getUser} from "@/api/onlineEducation/user";
import {getDept, getObject, getObjectPage} from "@/api/qualityObjectives/object";
import {addTable, editTable, getTargetById} from "@/api/qualityObjectives/table";
import {addNeedDiscren, editNeedDiscren} from "@/api/need/need";
import {verifyPhone} from "@/utils/validate";
import {developList} from "@/views/work/qualityInfo/supplierQuality/supplierList/components/qualityDatas";
import {getDepart} from "@/api/orgStructure/depart";
import {addReport, editReport} from "@/api/satisfiedNew/satisfiedNew";

const dialogVisible = ref(false);
const title = ref("");
const busRef = ref();
const length = ref()
const selectPopperClass = "max-width-select";
const emit = defineEmits(["getList"]);
const dataRef = ref();
const validatePhone = (rule, value, callback)=>{
  if(value === ''){
    callback(new Error('请输入手机号'))
  }else{
    if(!verifyPhone(value)){
      callback(new Error('手机号格式有误'))
    }else{
      callback()
    }
  }
}
const state = reactive({
  form: {
    id: '',
    companyId: null,
    deptId: null,
    reportName: '',
    year: '',
    number: null,
    endTime: null,
    grantAmount: null,
    recycleAmount: null,
    recycleRate: '',
    checkAmount:'',
    yearRate:'',
    ancientlyRate:'',
    researchSatisficing:'',
    deliverySatisficing:'',
    sumSatisficing:'',
    suggest:'',
    agentId:'',
    deptUser:'',
  },
  rules: {
    companyId: [{ required: true, message: '请选择企业', trigger: 'blur' }],
    reportName: [{ required: true, message: '请输入报告名称', trigger: 'blur' }],
    year: [{ required: true, message: '请选择年份', trigger: 'blur' }],
    number: [{ required: true, message: '请输入编号', trigger: 'blur' }],
    deptId: [{ required: true, message: '请选择实施部门', trigger: 'blur' }],
    endTime: [{ required: true, message: '请选择调查结束日期', trigger: 'blur' }],
    grantAmount: [{ required: true, message: '请输入问卷发放数', trigger: 'blur' }],
    recycleAmount: [{ required: true, message: '请输入问卷回收数', trigger: 'blur' }],
    recycleRate: [{ required: true, message: '请输入回收率', trigger: 'blur' }],
    checkAmount: [{ required: true, message: '请输入检查项目数量', trigger: 'blur' }],
    yearRate: [{ required: true, message: '请输入今年覆盖率', trigger: 'blur' }],
    ancientlyRate: [{ required: true, message: '请输入以往覆盖率', trigger: 'blur' }],
    researchSatisficing: [{ required: true, message: '请输入在研满意度', trigger: 'blur' }],
    deliverySatisficing: [{ required: true, message: '请输入交付满意度', trigger: 'blur' }],
    sumSatisficing: [{ required: true, message: '请输入总体满意度', trigger: 'blur' }],
    agentId: [{ required: true, message: '请选择经办人', trigger: 'blur' }],
    deptUser: [{ required: true, message: '请选择部门领导', trigger: 'blur' }],

  },
  isAdmin: false,
  companyList: [],
  deptList:[],
  peopleList: [],
})

onMounted(() => {


});
const openDialog = async (type, value,companyList) => {
  const userInfo = JSON.parse(Cookies.get('userInfo'))
  state.isAdmin = userInfo.userType === 0;
  state.form.companyName = userInfo.companyName
  state.form.companyId = userInfo.companyId
  if(state.isAdmin){
    state.form.companyId = value.companyId
    state.form.companyName = value.companyName
    state.companyList = companyList
  }
  title.value = type === 'add' ? '新增' : type ==='edit' ? '编辑' : '查看' ;
  if(type === 'edit' || type === 'review') {
    state.form = JSON.parse(JSON.stringify(value));
    if(state.isAdmin){
      state.form.companyId = value.companyId
      state.form.companyName = value.companyName
    }
    // state.dataList = JSON.parse(value.data)
  }
  await getDepartList()
  await getPeopleList()
  dialogVisible.value = true;
}

const onSubmit = async () => {
  state.form.mess = JSON.stringify(state.dataList)
  const valid = await busRef.value.validate();
  if(valid){
    if(title.value === '新增'){
      console.log('sta',state.form)
      const {id, ...data} = JSON.parse(JSON.stringify(state.form))
      const res = await addReport(data)
      if(res.code === 200){
        ElMessage({
          type: 'success',
          message: '新增成功'
        });
      }else{
        ElMessage.warning(res.message)
      }
      emit("getList")
      busRef.value.clearValidate();
      reset();
      dialogVisible.value = false;
    }else if(title.value === '编辑'){
      const {...data} = JSON.parse(JSON.stringify(state.form))
      const res = await editReport(data)
      if(res.code === 200){
        ElMessage({
          type: 'success',
          message: '编辑成功'
        });
      }else{
        ElMessage.warning(res.message)
      }
      emit("getList")
      busRef.value.clearValidate();
      reset();
      dialogVisible.value = false;
    }
  }
}

const handleClose = () => {
  busRef.value.clearValidate();
  reset();
  dialogVisible.value = false;
  emit("getList")

}
const reset = () => {
  state.form = {
    id: '',
    companyId: null,
    deptId: null,
    reportName: '',
    year: '',
    number: null,
    endTime: null,
    grantAmount: null,
    recycleAmount: null,
    recycleRate: '',
    checkAmount:'',
    yearRate:'',
    ancientlyRate:'',
    researchSatisficing:'',
    deliverySatisficing:'',
    sumSatisficing:'',
    suggest:'',
    agentId:'',
    deptUser:'',
  }
  state.checkProductTypes = []
  state.companyList = []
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

const getPeopleList = async ()=> {
  if(state.isAdmin && (state.form.companyId == 0 || state.form.companyId == null)){
    return
  }
  const queryParams = {
    pageNum: 1,
    pageSize: 9999,
    companyId: state.form.companyId
  }
  const res = await getUser(queryParams)
  if(res.code == 200){
    state.peopleList = res.data.list?res.data.list:[]
  }else{
    ElMessage.warning(res.message)
  }
};

const selectValueCom = async (val) => {
  state.form.agentId = null
  state.form.deptUser = null
  state.form.deptId = null
  state.companyList.forEach(item => {
    if(item.name === val){
      state.form.companyId = item.id
    }
  })
  await getDepartList()
  await getPeopleList()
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
  :deep(.el-table .cell){
    font-size: small;
  }
  .file {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
