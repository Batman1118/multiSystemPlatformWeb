<template>
  <div class="notice">
    <el-dialog
        v-model="dialogVisible"
        :title="title"
        width="1100px"
        :before-close="handleClose"
        :close-on-press-escape="false"
        :close-on-click-modal="false"
    >
      <el-form :model="state.form" size="default" ref="busRef" :rules="state.formRules"   label-width="150" label-position="right">
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="单位名称:" prop="companyId" v-if="state.isAdmin">
              <el-select v-model="state.form.companyId" placeholder="请选择" filterable clearable style="width: 100%" :disabled="title == '查看' || title == '编辑' || !state.isAdmin"  @change="selectValueCom" >
                <el-option
                    v-for="item in state.companyList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="8">
            <el-form-item label="反馈单名称:" prop="feedForm" >
              <el-input  :disabled="title === '查看'" v-model="state.form.feedForm" placeholder="反馈单名称"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="编号:" prop="number" >
              <el-input  :disabled="title === '查看'" v-model="state.form.number" placeholder="编号"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="8">
            <el-form-item label="产品名称:" prop="productName" >
              <el-input  :disabled="title === '查看'" v-model="state.form.productName" placeholder="产品名称"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="产品型号:" prop="productModel" >
              <el-input  :disabled="title === '查看'" v-model="state.form.productModel" placeholder="产品型号"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="产品公司编号:" prop="productNumber" >
              <el-input  :disabled="title === '查看'" v-model="state.form.productNumber" placeholder="产品公司编号"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="8">
            <el-form-item label="责任单位:" prop="dutyUnitId" >
              <el-input  :disabled="title === '查看'" v-model="state.form.dutyUnitId" placeholder="责任单位"></el-input>
<!--              <el-select-->
<!--                  :disabled="title === '查看'"-->
<!--                  v-model="state.form.dutyUnitId"-->
<!--                  placeholder="请选择部门"-->
<!--                  style="width: 240px;margin-bottom: 5px"-->
<!--              >-->
<!--                <el-option-->
<!--                    v-for="item in state.deptList"-->
<!--                    :key="item.deptId"-->
<!--                    :label="item.deptName"-->
<!--                    :value="item.deptId"-->
<!--                />-->
<!--              </el-select>-->
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="产品件号:" prop="partNum" >
              <el-input  :disabled="title === '查看'" v-model="state.form.partNum" placeholder="产品件号"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="8">
            <el-form-item label="反馈单位:" prop="feedUnitId" >
              <el-input  :disabled="title === '查看'" v-model="state.form.feedUnitId" placeholder="反馈单位"></el-input>
<!--              <el-select-->
<!--                  :disabled="title === '查看'"-->
<!--                  v-model="state.form.feedUnitId"-->
<!--                  placeholder="请选择部门"-->
<!--                  style="width: 240px;margin-bottom: 5px"-->
<!--              >-->
<!--                <el-option-->
<!--                    v-for="item in state.deptList"-->
<!--                    :key="item.deptId"-->
<!--                    :label="item.deptName"-->
<!--                    :value="item.deptId"-->
<!--                />-->
<!--              </el-select>-->
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="反馈人:" prop="feedUserId" >
              <el-input  :disabled="title === '查看'" v-model="state.form.feedUserId" placeholder="反馈人"></el-input>
<!--              <el-select clearable v-model="state.form.feedUserId" :disabled="title =='查看'" filterable  style="width: 240px;margin-bottom: 5px">-->
<!--                <el-option-->
<!--                    v-for="item in state.peopleList"-->
<!--                    :key="item.id"-->
<!--                    :label="item.name"-->
<!--                    :value="item.id"-->
<!--                />-->
<!--              </el-select>-->
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="反馈日期:" prop="feedTime" >
              <el-date-picker
                  :disabled="title === '查看'"
                  v-model="state.form.feedTime"
                  type="date"
                  placeholder="请选择日期"
                  value-format="YYYY-MM-DD"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="反馈质量问题概述:" prop="feedQuestion" >
              <el-input  :disabled="title === '查看'" type="textarea" :rows="4" v-model="state.form.feedQuestion" placeholder=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="处置情况概述:" prop="dispose" >
              <el-input  :disabled="title === '查看'" type="textarea" :rows="4" v-model="state.form.dispose" placeholder=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="处置人:" prop="disposeId" >
              <el-select clearable v-model="state.form.disposeId" :disabled="title =='查看'" filterable  style="width: 100%;margin-bottom: 5px">
                <el-option
                    v-for="item in state.peopleList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="日期:" prop="disposeTime" >
              <el-date-picker
                  style="width: 100%"
                  :disabled="title === '查看'"
                  v-model="state.form.disposeTime"
                  type="date"
                  placeholder="请选择日期"
                  value-format="YYYY-MM-DD"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="检验员:" prop="checkOutId" >
              <el-select clearable v-model="state.form.checkOutId" :disabled="title =='查看'" filterable  style="width: 100%;margin-bottom: 5px">
                <el-option
                    v-for="item in state.peopleList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="日期:" prop="checkOutTime" >
              <el-date-picker
                  style="width: 100%"
                  :disabled="title === '查看'"
                  v-model="state.form.checkOutTime"
                  type="date"
                  placeholder="请选择日期"
                  value-format="YYYY-MM-DD"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="反馈单位复查人:" prop="reviewId" >
              <el-select clearable v-model="state.form.reviewId" :disabled="title =='查看'" filterable  style="width: 100%;margin-bottom: 5px">
                <el-option
                    v-for="item in state.peopleList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="日期:" prop="reviewTime" >
              <el-date-picker
                  style="width: 100%"
                  :disabled="title === '查看'"
                  v-model="state.form.reviewTime"
                  type="date"
                  placeholder="请选择日期"
                  value-format="YYYY-MM-DD"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="返工工时:" prop="rework" >
              <el-input  :disabled="title === '查看'" @input="state.form.rework= state.form.rework.replace(/[^\d.]/g, '') .replace(/\.+/g, '.').replace(/^\./, '0.').replace(/^(\d*\.?\d{0,2}).*/, '$1')" v-model="state.form.rework" placeholder="返工工时"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="器材消耗:" prop="equipment" >
              <el-input  :disabled="title === '查看'" v-model="state.form.equipment" placeholder="器材消耗"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="延误生产工时:" prop="delay" >
              <el-input  :disabled="title === '查看'" @input="state.form.delay= state.form.delay.replace(/[^\d.]/g, '') .replace(/\.+/g, '.').replace(/^\./, '0.').replace(/^(\d*\.?\d{0,2}).*/, '$1')" v-model="state.form.delay" placeholder="延误生产工时"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="其他质量损伤:" prop="damage" >
              <el-input  :disabled="title === '查看'" v-model="state.form.damage" placeholder="其他质量损伤"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="检验组长:" prop="teamId" >
              <el-select clearable v-model="state.form.teamId" :disabled="title =='查看'" filterable  style="width: 100%;margin-bottom: 5px">
                <el-option
                    v-for="item in state.peopleList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="日期:" prop="teamTime" >
              <el-date-picker
                  style="width: 100%"
                  :disabled="title === '查看'"
                  v-model="state.form.teamTime"
                  type="date"
                  placeholder="请选择日期"
                  value-format="YYYY-MM-DD"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="责任单位领导:" prop="dutyLeaderId" >
              <el-select clearable v-model="state.form.dutyLeaderId" :disabled="title =='查看'" filterable  style="width: 100%;margin-bottom: 5px">
                <el-option
                    v-for="item in state.peopleList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="日期:" prop="dutyLeaderTime" >
              <el-date-picker
                  style="width: 100%"
                  :disabled="title === '查看'"
                  v-model="state.form.dutyLeaderTime"
                  type="date"
                  placeholder="请选择日期"
                  value-format="YYYY-MM-DD"
              />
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
import {reactive, ref, toRefs} from 'vue'
import {ElMessage, ElMessageBox} from "element-plus";
import {verifyPhone} from "@/utils/validate";
import Cookies from "js-cookie";
import {addCustomer, editCustomer} from "@/api/customerList";
import {getDept} from "@/api/qualityObjectives/object";
import {getUser} from "@/api/onlineEducation/user";
import {addInternal, editInternal} from "@/api/internal/need";

const dialogVisible = ref(false);
const title = ref("");
const busRef = ref();
const length = ref()
const emit = defineEmits(["getList"]);
const state = reactive({
  form: {
    id: '',
    companyId: '',
    feedForm: "",
    number: "",
    productName: "",
    productModel: "",
    productNumber: "",
    dutyUnitId: null,
    partNum: "",
    feedUnitId: null,
    feedUserId: null,
    feedTime: "",
    feedQuestion: "",
    disposeId: null,
    disposeTime: "",
    checkOutId: null,
    checkOutTime: "",
    reviewId: null,
    reviewTime: "",
    rework: "",
    equipment: "",
    delay: "",
    damage: "",
    teamId: null,
    teamTime: "",
    dutyLeaderId: null,
    dutyLeaderTime: ""
  },
  formRules:{
    companyId: [{ required: true, message: '请选择企业', trigger: 'blur' }],
    feedForm: [{ required: true, message: '请输入反馈单名称', trigger: 'blur' }],
    number: [{ required: true, message: '请输入编号', trigger: 'blur' }],
    productName: [{ required: true, message: '请输入产品名称', trigger: 'blur' }],
    productModel:[{ required: true, message: '请输入产品型号', trigger: 'blur' }],
    productNumber: [{ required: true, message: '请输入产品公司编号', trigger: 'blur' }],
    dutyUnitId: [{ required: true, message: '请输入责任单位', trigger: 'blur' }],
    partNum: [{ required: true, message: '请输入产品件号', trigger: 'blur' }],
    feedUnitId: [{ required: true, message: '请输入反馈单位', trigger: 'blur' }],
    feedUserId: [{ required: true, message: '请输入反馈人', trigger: 'blur' }],
    feedTime: [{ required: true, message: '请选择反馈日期', trigger: 'blur' }],
    feedQuestion: [{ required: true, message: '请输入反馈问题描述', trigger: 'blur' }],
    // disposeId: [{ required: true, message: '请选择处置人', trigger: 'blur' }],
    // disposeTime: [{ required: true, message: '请选择处置人日期', trigger: 'blur' }],
    // checkOutId: [{ required: true, message: '请选择检验人', trigger: 'blur' }],
    // checkOutTime: [{ required: true, message: '请选择检验人日期', trigger: 'blur' }],
    // reviewId: [{ required: true, message: '请选择反馈单位复查人', trigger: 'blur' }],
    // reviewTime: [{ required: true, message: '请选择反馈单位复查人日期', trigger: 'blur' }],
    // rework: [{ required: true, message: '请输入返工工时', trigger: 'blur' }],
    // equipment: [{ required: true, message: '请输入器材消耗', trigger: 'blur' }],
    // delay: [{ required: true, message: '请输入延误工时', trigger: 'blur' }],
    // damage: [{ required: true, message: '请输入其他质量损伤', trigger: 'blur' }],
    // teamId: [{ required: true, message: '请选择检验组长', trigger: 'blur' }],
    // teamTime: [{ required: true, message: '请选择检验组长日期', trigger: 'blur' }],
    dutyLeaderId: [{ required: true, message: '请选择责任单位领导', trigger: 'blur' }],
    dutyLeaderTime: [{ required: true, message: '请选择责任单位领导日期', trigger: 'blur' }]
  },
  companyList: [],
  isAdmin: false,
  deptList: [],
  peopleList: [],
})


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
    state.form.disposeId =  state.form.disposeId ?state.form.disposeId:null
    state.form.checkOutId =  state.form.checkOutId ?state.form.checkOutId:null
    state.form.reviewId =  state.form.reviewId ?state.form.reviewId:null
    state.form.teamId =  state.form.teamId ?state.form.teamId:null
    state.form.rework =  state.form.teamId ?state.form.rework:null
    state.form.delay =  state.form.delay ?state.form.delay:null

    if(state.isAdmin){
      state.form.companyId = value.companyId
      state.form.companyName = value.companyName
    }
  }
  await getDeptList()
  await getPeopleList()
  dialogVisible.value = true;
}
const getDeptList = async () => {
  if(state.isAdmin && (state.form.companyId == 0 || state.form.companyId == null)){
    return
  }
  const param = {
    pageNum: 1,
    pageSize: 999,
    companyId: state.form.companyId
  }
  const res = await getDept(param)
  if(res.code === 200){
    state.deptList = res.data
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
const onSubmit = async () => {
  const valid = await busRef.value.validate();
  if(!state.isAdmin){
    const userInfo = JSON.parse(Cookies.get('userInfo'))
    state.form.companyId = userInfo.companyId
  }
  if(valid){
    if(title.value === '新增'){
      const {id, ...data} = JSON.parse(JSON.stringify(state.form))
      const res = await addInternal(data)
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
      const res = await editInternal(data)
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
const selectValueCom = (val) => {
  state.form.dutyUnitId = null
  state.form.feedUnitId = null
  state.form.feedUserId = null
  state.form.disposeId = null
  state.form.checkOutId = null
  state.form.reviewId = null
  state.form.dutyLeaderId = null
  state.form.teamId = null
  state.companyList.forEach(item => {
    if(item.name === val){
      state.form.companyId = item.id
    }
  })
  getPeopleList()
  getDeptList()
}

const reset = () => {
  state.form = {
    id: '',
    companyId: '',
    feedForm: "",
    number: "",
    productName: "",
    productModel: "",
    productNumber: "",
    dutyUnitId: null,
    partNum: "",
    feedUnitId: null,
    feedUserId: null,
    feedTime: "",
    feedQuestion: "",
    disposeId: null,
    disposeTime: "",
    checkOutId: null,
    checkOutTime: "",
    reviewId: null,
    reviewTime: "",
    rework: "",
    equipment: "",
    delay: "",
    damage: "",
    teamId: null,
    teamTime: "",
    dutyLeaderId: null,
    dutyLeaderTime: ""
  }
  state.companyList = []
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
