<template>
  <div class="notice">
    <el-dialog
        v-model="dialogVisible"
        :title="title"
        width="900px"
        :before-close="handleClose"
        :close-on-press-escape="false"
        :close-on-click-modal="false"
    >
      <el-form :model="state.form" size="default" ref="busRef" :rules="state.rules"  label-position="right" label-width="130">
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="企业名称:" prop="companyId" v-if="state.isAdmin">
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
        </el-row>
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="记录名称:" prop="recordName" >
              <el-input  :disabled="title === '查看'" v-model="state.form.recordName" placeholder="记录名称"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="编号:" prop="number" >
              <el-input  :disabled="title === '查看'" v-model="state.form.number" placeholder="编号"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="客户单位/姓名:" prop="client" >
              <el-input  :disabled="title === '查看'" v-model="state.form.client" placeholder="客户单位/姓名"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="联系电话:" prop="phone" >
              <el-input  :disabled="title === '查看'" v-model="state.form.phone" placeholder="联系电话"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="沟通时间:" prop="comTime" >
              <el-date-picker
                  :disabled="title === '查看'"
                  v-model="state.form.comTime"
                  type="date"
                  value-format="YYYY-MM-DD"
                  placeholder="请选择日期"
                  style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="沟通方式:" prop="comMethod" >
              <el-checkbox-group v-model="state.checkMethodList" :disabled="title === '查看'" style="display: flex;flex-wrap: wrap" @change="changeCheck('method')" class="custom-checkbox-group">
                <div v-for="(item,index) in state.methodsList">
                  <el-checkbox :label="item.id" :key="item.id" style="margin-left: 20px;">
                    {{item.name}}
                    <el-input
                        :disabled="title === '查看'"
                        v-if="item.id == 5 && state.checkMethodList.includes(5)"
                        v-model="state.form.methodMess"
                        style="margin-left: 5px;width: 160px"
                        placeholder="请输入其他"
                        size="small"
                    />
                  </el-checkbox>
                </div>
              </el-checkbox-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="沟通地点:" prop="comAddr" >
              <el-input  :disabled="title === '查看'" v-model="state.form.comAddr" placeholder="沟通地点"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="沟通类型:" prop="comType" >
              <el-checkbox-group v-model="state.checkTypeList" :disabled="title === '查看'" style="display: flex;flex-wrap: wrap" @change="changeCheck('type')" class="custom-checkbox-group">
                <div v-for="(item,index) in state.typeList">
                  <el-checkbox :label="item.id" :key="item.id" style="margin-left: 20px;">
                    {{item.name}}
                    <el-input
                        :disabled="title === '查看'"
                        v-if="item.id == 5 && state.checkTypeList.includes(5)"
                        v-model="state.form.typeMess"
                        style="margin-left: 5px;width: 160px"
                        placeholder="请输入其他"
                        size="small"
                    />
                  </el-checkbox>
                </div>
              </el-checkbox-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" style="margin-top: 10px">
          <el-col :span="12">
            <el-form-item label="详细内容:" prop="detailMess" >
              <el-input  :disabled="title === '查看'" type="textarea" :rows="4" v-model="state.form.detailMess" placeholder="详细内容"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="记录人:" prop="detailUser" >
              <el-select clearable v-model="state.form.detailUser" :disabled="title =='查看'" filterable placeholder="" style="width: 100%">
                <el-option
                    v-for="item in state.peopleList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="时间:" prop="detailTime" >
              <el-date-picker
                  :disabled="title === '查看'"
                  v-model="state.form.detailTime"
                  type="date"
                  value-format="YYYY-MM-DD"
                  placeholder="请选择日期"
                  style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="处理过程描述:" prop="disposeMess" >
              <el-input  :disabled="title === '查看'" type="textarea" :rows="4" v-model="state.form.disposeMess" placeholder="处理过程描述"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="记录人:" prop="disposeUser" >
              <el-select clearable v-model="state.form.disposeUser" :disabled="title =='查看'" filterable placeholder="" style="width: 100%">
                <el-option
                    v-for="item in state.peopleList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="时间:" prop="disposeTime" >
              <el-date-picker
                  :disabled="title === '查看'"
                  v-model="state.form.disposeTime"
                  type="date"
                  value-format="YYYY-MM-DD"
                  placeholder="请选择日期"
                  style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="领导审阅:" prop="leaderMess" >
              <el-input  :disabled="title === '查看'" type="textarea" :rows="4" v-model="state.form.leaderMess" placeholder="领导审阅"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="记录人:" prop="leaderUser" >
              <el-select clearable v-model="state.form.leaderUser" :disabled="title =='查看'" filterable placeholder="" style="width: 100%">
                <el-option
                    v-for="item in state.peopleList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="时间:" prop="leaderTime" >
              <el-date-picker
                  :disabled="title === '查看'"
                  v-model="state.form.leaderTime"
                  type="date"
                  value-format="YYYY-MM-DD"
                  placeholder="请选择日期"
                  style="width: 100%"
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
import {onMounted, reactive, ref, toRefs} from 'vue'
import Cookies from "js-cookie";
import {getCompany} from "@/api/onlineEducation/company";
import {ElMessage} from "element-plus";
import {getUser} from "@/api/onlineEducation/user";
import {getDept, getObject, getObjectPage} from "@/api/qualityObjectives/object";
import {addTable, editTable, getTargetById} from "@/api/qualityObjectives/table";
import {addNeedDiscren, editNeedDiscren} from "@/api/need/need";
import {addCustomerCommunicate, editCustomerCommunicate} from "@/api/customerCommunicate";
import {verifyPhone} from "@/utils/validate";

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
    companyId: '',
    recordName: "",
    number: "",
    client: "",
    phone: "",
    comTime: "",
    comAddr: "",
    comMethod: "",
    methodMess: "",
    comType: "",
    typeMess: "",
    detailMess: "",
    detailUser: null,
    detailTime: "",
    disposeMess: "",
    disposeUser: null,
    disposeTime: "",
    leaderMess: "",
    leaderUser: null,
    leaderTime: ""
  },
  rules: {
    companyId: [{ required: true, message: '请选择企业', trigger: 'blur' }],
    recordName: [{ required: true, message: '请输入记录名称', trigger: 'blur' }],
    number: [{ required: true, message: '请输入编号', trigger: 'blur' }],
    client: [{ required: true, message: '请输入客户单位/姓名', trigger: 'blur' }],
    phone: [{required: true, trigger: "blur", validator: validatePhone}],
    comTime: [{ required: true, message: '请选择沟通时间', trigger: 'blur' }],
    comAddr: [{ required: true, message: '请输入沟通地点', trigger: 'blur' }],
    comMethod: [{ required: true, message: '请选择沟通方式', trigger: 'blur' }],
    methodMess: [{ required: true, message: '请输入其他详细内容', trigger: 'blur' }],
    comType: [{ required: true, message: '请选择沟通类型', trigger: 'blur' }],
    typeMess: [{ required: true, message: '请输入其他详细内容', trigger: 'blur' }],
    detailMess: [{ required: true, message: '请输入详细内容', trigger: 'blur' }],
    detailUser: [{ required: true, message: '请选择详细内容记录人', trigger: 'blur' }],
    detailTime: [{ required: true, message: '请选择时间', trigger: 'blur' }],
    disposeMess: [{ required: true, message: '请输入处理过程描述', trigger: 'blur' }],
    disposeUser: [{ required: true, message: '请选择处理过程记录人', trigger: 'blur' }],
    disposeTime: [{ required: true, message: '请选择时间', trigger: 'blur' }],
    leaderMess: [{ required: true, message: '请输入领导审阅', trigger: 'blur' }],
    leaderUser: [{ required: true, message: '请选择记录人', trigger: 'blur' }],
    leaderTime: [{ required: true, message: '请选择时间', trigger: 'blur' }],
  },
  peopleList: [],
  isAdmin: false,
  companyList: [],
  checkMethodList: [],
  methodsList: [
    {
      id: 1,
      name: '面谈'
    },
    {
      id: 2,
      name: '电话'
    },
    {
      id: 3,
      name: '信函'
    },
    {
      id: 4,
      name: '邮件'
    },
    {
      id: 5,
      name: '其他:'
    },
  ],
  checkTypeList: [],
  typeList: [
    {
      id: 1,
      name: '建议'
    },
    {
      id: 2,
      name: '咨询'
    },
    {
      id: 3,
      name: '反馈'
    },
    {
      id: 4,
      name: '抱怨'
    },
    {
      id: 5,
      name: '其他:'
    },
  ]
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
    for (let key in state.form) {
      if (key in value) {
        state.form[key] = value[key];
      }
    }
    state.checkMethodList = state.form.comMethod.split(',').map(Number)
    state.checkTypeList = state.form.comType.split(',').map(Number)
    if(state.isAdmin){
      state.form.companyId = value.companyId
      state.form.companyName = value.companyName
    }
  }
  await getPeopleList()
  dialogVisible.value = true;
}
const onSubmit = async () => {
  console.log('state.form',state.form)
  const valid = await busRef.value.validate();
  if(valid){
    if(title.value === '新增'){
      console.log('sta',state.form)
      const {id, ...data} = JSON.parse(JSON.stringify(state.form))
      const res = await addCustomerCommunicate(data)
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
      const res = await editCustomerCommunicate(data)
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
const handleClose = () => {
  busRef.value.clearValidate();
  reset();
  dialogVisible.value = false;
  emit("getList")

}
const reset = () => {
  state.form = {
    id: '',
    companyId: '',
    recordName: "",
    number: "",
    client: "",
    phone: "",
    comTime: "",
    comAddr: "",
    comMethod: "",
    methodMess: "",
    comType: "",
    typeMess: "",
    detailMess: "",
    detailUser: null,
    detailTime: "",
    disposeMess: "",
    disposeUser: null,
    disposeTime: "",
    leaderMess: "",
    leaderUser: null,
    leaderTime: ""
  }
  state.companyList = []
  state.checkMethodList = []
  state.checkTypeList = []
}


const changeCheck = (type) => {
  switch (type) {
    case 'type': state.form.comType = state.checkTypeList.join(','); if(!state.checkTypeList.includes(5))state.form.typeMess = '' ;break;
    case 'method': state.form.comMethod = state.checkMethodList.join(',');if(!state.checkMethodList.includes(5))state.form.methodMess = ''; break;
  }

}


const selectValueCom = (val) => {
  state.form.detailUser = null
  state.form.detailTime = null
  state.form.disposeUser = null
  state.form.disposeTime = null
  state.form.leaderUser = null
  state.form.leaderTime = null
  state.companyList.forEach(item => {
    if(item.name === val){
      state.form.companyId = item.id
    }
  })

  getPeopleList()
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
