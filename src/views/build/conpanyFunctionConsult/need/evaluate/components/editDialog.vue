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
      <el-form :model="state.form" size="default" ref="busRef" :rules="state.rules"  label-position="right" >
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
          <el-col :span="24">
            <el-form-item label="相关方期望或要求识别表:" prop="expectDiscrenId" >
              <el-select
                  v-model="state.form.expectDiscrenId"
                  placeholder="请选择"
                  style="width: 100%"
                  @change="changeDiscren"
                  :disabled="title === '查看'"
              >
                <el-option
                    v-for="item in state.needList"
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
            <el-form-item label="相关方期望或要求评价表:" :label-width="110" prop="expectContents" >
              <div style="display: flex;width: 100%;">
                <el-table :data="state.form.expectContents" :border="true" >
                  <el-table-column type="index" label="序号"  align="center"></el-table-column>
                  <el-table-column label="相关方" prop="stakeholder" align="center" width="150"/>
                  <el-table-column label="期望或要求" prop="message" align="center" width="150">
                    <template #default="{row,$index}">
                      <div v-for="(i,index) in row.expectContentMesses" :key="index">
<!--                          <span>{{ i.expectation }}</span>-->
                        <el-input style="margin-bottom: 15px" disabled type="textarea" :rows="4" v-model="i.expectation"></el-input>
                      </div>
                    </template>
                  </el-table-column>
                  <el-table-column label="应对措施" prop="message" align="center">
                    <template #default="{row,$index}">
                      <div v-for="(i,index) in row.expectContentMesses" :key="index">
<!--                        <span>{{ i.solutions }}</span>-->
                        <el-input disabled style="margin-bottom: 15px" type="textarea" :rows="4" v-model="i.solutions"></el-input>
                      </div>
                    </template>
                  </el-table-column>
                  <el-table-column label="评价结果" prop="review" align="center" >
                    <template #default="{row,$index}">
                      <div v-for="(i,index) in row.expectContentMesses" :key="index">
                        <el-form-item :prop="'expectContents.' + '[' + $index + '].' +'expectContentMesses.' + '[' + index + ']' + '.review'" :rules="state.rules.review">
                          <el-input style="margin-bottom: 15px" :disabled="title === '查看'" type="textarea" :rows="4" v-model="i.review" placeholder="请输入"></el-input>
                        </el-form-item>
                      </div>
                    </template>
                  </el-table-column>
<!--                  <el-table-column label="操作" align="center" width="120" v-if="title !== '查看'" >-->
<!--                    <template #default="scope">-->
<!--                      <el-button link type="danger"  @click="delTable(scope.row)" >删除</el-button>-->
<!--                    </template>-->
<!--                  </el-table-column>-->
                </el-table>
<!--                <el-button-->
<!--                    :disabled="title === '查看'"-->
<!--                    type="primary"-->
<!--                    @click="addTableData"-->
<!--                    style="margin-left: 10px"-->
<!--                >新增</el-button>-->
              </div>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="评价人:" prop="evaluateId" >
              <el-select clearable v-model="state.form.evaluateId" :disabled="title =='查看'" filterable  style="width: 240px">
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
          <el-col :span="12">
            <el-form-item label="确认人:" prop="confirmId" >
              <el-select clearable v-model="state.form.confirmId" :disabled="title =='查看'" filterable  style="width: 240px">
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
            <el-form-item label="日期:" prop="evaluateTime" >
              <el-date-picker
                  :disabled="title === '查看'"
                  v-model="state.form.evaluateTime"
                  type="date"
                  placeholder="请选择日期"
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
import {addNeedEvaluate, editNeedEvaluate, getNeedEvaluateAll} from "@/api/need/need";

const dialogVisible = ref(false);
const title = ref("");
const busRef = ref();
const length = ref()
const selectPopperClass = "max-width-select";
const emit = defineEmits(["getList"]);
const dataRef = ref();
const state = reactive({
  form: {
    id: '',
    companyId: null,
    expectDiscrenId: null,
    evaluateId: null,
    confirmId: null,
    evaluateTime: null,
    expectContents:[]
  },
  rules: {
    companyId: [{ required: true, message: '请选择企业', trigger: 'blur' }],
    expectDiscrenId: [{ required: true, message: '请选择相关方期望或要求识别表', trigger: 'blur' }],
    evaluateId: [{ required: true, message: '请选择评价人', trigger: 'blur' }],
    confirmId: [{ required: true, message: '请选择确认人', trigger: 'blur' }],
    evaluateTime: [{ required: true, message: '请选择时间', trigger: 'blur' }],
    checkId: [{ required: true, message: '请选择审核人', trigger: 'blur' }],
    dateTime: [{ required: true, message: '请选择日期', trigger: 'blur' }],
    review: [{required: true, message: "", trigger: "blur"}],
  },
  peopleList: [],
  isAdmin: false,
  companyList: [],
  needList: [],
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
    state.form.confirmId = Number(state.form.confirmId)
    if(state.isAdmin){
      state.form.companyId = value.companyId
      state.form.companyName = value.companyName
    }
  }

  await getNeedList()
  await getPeopleList()
  dialogVisible.value = true;
}

const getNeedList = async () => {
  if(state.isAdmin && (state.form.companyId == 0 || state.form.companyId == null)){
    return
  }
  const res = await getNeedEvaluateAll({companyId: state.form.companyId})
  if(res.code === 200){
    state.needList = res.data.map(item => {
      return {
        ...item,
        name: item.year + '年度' + item.deptName + '相关方期望或要求识别表'
      }
    })
  }else{
    ElMessage.warning(res.message)
  }
}
const onSubmit = async () => {
  const valid = await busRef.value.validate();
  if(valid){
    if(title.value === '新增'){
      console.log('sta',state.form)
      const {id, ...data} = JSON.parse(JSON.stringify(state.form))
      const res = await addNeedEvaluate(data)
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
      const res = await editNeedEvaluate(data)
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
    expectDiscrenId: null,
    evaluateId: null,
    confirmId: null,
    evaluateTime: null,
    expectContents:[]
  }
  state.peopleList = []
  state.companyList = []
  state.needList = []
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
const changeDiscren = (val) => {
  state.needList.forEach(item => {
    if(item.id == val){
      state.form.expectContents = item.expectContents
    }
  })
}



const selectValueCom = (val) => {
  state.form.confirmId = null
  state.form.evaluateId = null
  state.form.expectDiscrenId = null
  state.companyList.forEach(item => {
    if(item.name === val){
      state.form.companyId = item.id
    }
  })
  getNeedList()
  getPeopleList()
}

const addTableData = () => {
    state.form.outEnvironment.push({})
}
const delTable = (val) => {
  state.form.outEnvironment = state.form.outEnvironment.filter(item=> item != val)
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
