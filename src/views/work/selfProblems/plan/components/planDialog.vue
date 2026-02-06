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
      <el-form :model="state.form" size="default" ref="busRef" :rules="state.formRules"  label-width="100px" >
        <el-form-item label="单位名称:" prop="companyId" v-if="state.isAdmin">
          <el-select
              v-model="state.form.companyId"
              filterable
              clearable
              style="width: 100%"
              :disabled="title == '查看' || title == '编辑' || !state.isAdmin"
              @change="selectValueCom"
          >
            <el-option
                v-for="item in state.companyList"
                :key="item.id"
                :label="item.name"
                :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="年份:" prop="year" >
          <el-select
              :disabled="title === '查看'"
              v-model="state.form.year"
              filterable
              allow-create
              default-first-option
              :reserve-keyword="false"
              @change="handleChangeNum"
              style="width: 100%"
          >
            <el-option
                v-for="item in state.yearList"
                :key="item.value"
                :label="item.label"
                :value="item.label"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="审核目的：" prop="auditPurpose" >
          <el-input v-model="state.form.auditPurpose" :rows="2" type="textarea" :disabled="title === '查看'"/>
        </el-form-item>
        <el-form-item label="审核依据：" prop="reviewBasis" >
          <el-input v-model="state.form.reviewBasis" :rows="2" type="textarea" :disabled="title === '查看'"/>
        </el-form-item>
        <el-form-item label="审核范围：" prop="reviewScope" >
          <el-input v-model="state.form.reviewScope" :rows="2" type="textarea" :disabled="title === '查看'"/>
        </el-form-item>
        <el-form-item label="审核日期：" prop="reviewStart" >
          <el-date-picker
              :disabled="title === '查看'"
              v-model="checkTime"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              format="YYYY-MM-DD"
          />
        </el-form-item>
        <el-form-item label="审核组长/审核员：" prop="reviewPerson" >
          <el-input v-model="state.form.reviewPerson" :rows="2" type="textarea" :disabled="title === '查看'"/>
        </el-form-item>
        <el-form-item label="审核起止时间：" prop="firstStarttime" >
          <div style="display: flex;flex-direction: column">
            <el-date-picker
                :disabled="title === '查看'"
                v-model="checkStartTime"
                type="datetimerange"
                range-separator="至"
                start-placeholder="首次会议开始时间"
                end-placeholder="首次会议结束时间"
                format="YYYY-MM-DD HH:mm:ss"
                style="width: 100%"
            />
            <el-date-picker
                :disabled="title === '查看'"
                style="margin-top: 10px;width: 100%"
                v-model="checkEndTime"
                type="datetimerange"
                range-separator="至"
                start-placeholder="末次会议开始时间"
                end-placeholder="末次会议结束时间"
                format="YYYY-MM-DD HH:mm:ss"
            />
          </div>
        </el-form-item>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item >
              <el-button
                  :disabled="title === '查看'"
                  type="primary"
                  @click="addTable"
              >新增</el-button>
                <el-table style="margin-top: 10px;margin-bottom: 20px" :data="state.form.deptList" :border="true">
                  <el-table-column label="日期" prop="date" align="center">
                    <template #default="{row,$index}">
                      <el-form-item :prop="'deptList.' + '[' + $index + ']' + '.date'" :rules="state.rules.date">
                        <el-date-picker
                            :disabled="title === '查看'"
                            v-model="row.date"
                            type="date"
                            placeholder="请选择"
                            format="YYYY-MM-DD"
                        />
<!--                        <el-input :disabled="title === '查看'" type="textarea" v-model="row.date" placeholder="请输入"></el-input>-->
                      </el-form-item>
                    </template>
                  </el-table-column>
                  <el-table-column label="时间" prop="endTime" align="center" width="140">
                    <template #default="{row,$index}">
                      <el-form-item :prop="'deptList.' + '[' + $index + ']' + '.endTime'" :rules="state.rules.endTime">
<!--                        <el-input :disabled="title === '查看'" type="textarea" v-model="row.time" placeholder="请输入"></el-input>-->
                       <div style="display: flex;flex-direction: column;align-items: center">
                         <el-time-select
                             :disabled="title === '查看'"
                             v-model="row.startTime"
                             style="width: 120px"
                             :max-time="row.endTime"
                             class="mr-4"
                             placeholder="开始"
                             start="00:00"
                             step="00:15"
                             end="23:59"
                         />
                         <el-time-select
                             :disabled="title === '查看'"
                             v-model="row.endTime"
                             style="width: 120px;margin-top: 5px"
                             :min-time="row.startTime"
                             placeholder="结束"
                             start="00:00"
                             step="00:15"
                             end="23:59"
                         />
                       </div>
                      </el-form-item>
                    </template>
                  </el-table-column>
                  <el-table-column label="受审核部门" prop="deptId" align="center" width="190">
                    <template  #default="{row,$index}">
                      <el-form-item :prop="'deptList.' + '[' + $index + ']' + '.deptId'" :rules="state.rules.deptId">
                        <el-select
                            :disabled="title === '查看'"
                            v-model="row.deptId"
                            placeholder="请选择部门"
                            style="width: 240px"
                            @change="changeDept(row)"
                        >
                          <el-option
                              v-for="item in state.deptList"
                              :key="item.deptId"
                              :label="item.deptName"
                              :value="item.deptId"
                          />
                        </el-select>
                      </el-form-item>
                    </template>
                  </el-table-column>
                  <el-table-column label="事项/要素" prop="dept" align="center">
                    <template #default="{row,$index}">
                      <span>{{row.termNum}}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="审核员" prop="dept" align="center" width="230">
                    <template #default="{row,$index}">
                      <el-form-item :prop="'deptList.' + '[' + $index + ']' + '.checkId'" :rules="state.rules.checkId">
                        <el-select clearable v-model="row.checkId" :disabled="title =='查看'" collapse-tags  collapse-tags-tooltip  filterable multiple  style="width: 240px">
                          <el-option
                              v-for="item in state.interUserList"
                              :key="item.personId"
                              :label="item.personName"
                              :value="item.personId"
                          />
                        </el-select>
                      </el-form-item>
                    </template>
                  </el-table-column>
                  <el-table-column label="操作" align="center" width="120" v-if="title !== '查看'" >
                    <template #default="scope">
                      <el-button link type="danger"  @click="delTable(scope.row)" >删除</el-button>
                    </template>
                  </el-table-column>
                </el-table>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="编制:" prop="compilationId" >
              <el-select clearable v-model="state.form.compilationId" :disabled="title =='查看'" filterable  style="width: 240px">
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
            <el-form-item label="校对:" prop="proofreadId" >
              <el-select clearable v-model="state.form.proofreadId" :disabled="title =='查看'" filterable  style="width: 240px">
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
            <el-form-item label="审核:" prop="checkId" >
              <el-select clearable v-model="state.form.checkId" :disabled="title =='查看'" filterable  style="width: 240px">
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
            <el-form-item label="批准:" prop="ratifyId" >
              <el-select clearable v-model="state.form.ratifyId" :disabled="title =='查看'" filterable  style="width: 240px">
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
            <el-button type="primary"   @click="onSubmit" size="default" v-preReClick>确认</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>
<script setup>
import {nextTick, onMounted, reactive, ref, toRefs} from 'vue'
import Editor from "@/components/Editor/index.vue";
import {ElMessage} from "element-plus";
import {addNotice} from "@/api/backManage/notice";
import {addDict, editDict, getDictDetail} from "@/api/backManage/evaluate";
import {addCompany, checkName, distributeCompany, editCompany, getCompany} from "@/api/onlineEducation/company";
import {verifyPhone} from "@/utils/validate";
import {addBasic, editBasic} from "@/api/companyInfo/basicInfo";
import Cookies from "js-cookie";
import {getUser} from "@/api/onlineEducation/user";
import {getDept} from "@/api/qualityObjectives/object";
import {addPlan, editPlan} from "@/api/selfProblems/plan";
import {getPersonPage} from "@/api/selfProblems/nameList";

const dialogVisible = ref(false);
const title = ref("");
const busRef = ref();
const length = ref()
const checkTime = ref([])
const checkStartTime = ref([])
const checkEndTime = ref([])
const emit = defineEmits(["getList"]);
const validateFieldsReview = (rule, value, callback) =>{
  if (checkTime.value && checkTime.value.length >0 ) {
    callback();
  } else {
    callback(new Error('请选择时间'));
  }
}
const validateFields = (rule, value, callback) =>{
  if (checkStartTime.value && checkStartTime.value.length >0 && checkEndTime.value && checkEndTime.value.length >0 ) {
    callback();
  } else {
    callback(new Error('请选择时间'));
  }
}
const state = reactive({
  form: {
    id: '',
    companyId: null,
    year: "2025", //年份
    auditPurpose: "", //审核目的
    reviewBasis: "", //审核依据
    reviewScope: "", //审核范围
    reviewStart: "",
    reviewEnd: "", //审核时间
    reviewPerson: "", //审核组
    firstStarttime: "", //首次审核开始时间
    firstEndtime: "", //首次审核结束时间
    lastStarttime: "", //末次审核开始时间
    lastEndtime: "", //末次审核结束时间
    compilationId: null, //编制人id
    proofreadId: null, //校对人id
    checkId: null, //审核人id
    ratifyId: null, //批准人id
    deptList: []
  },
  interUserList: [],
  formRules:{
    companyId: [{ required: true, message: '请选择企业', trigger: 'blur' }],
    year:  [{ required: true, message: '请输入年份', trigger: 'blur' }],
    auditPurpose: [{ required: true, message: '请输入审核目的', trigger: 'blur' }], //审核目的
    reviewBasis: [{ required: true, message: '请输入审核依据', trigger: 'blur' }],//审核依据
    reviewScope:[{ required: true, message: '请输入审核范围', trigger: 'blur' }], //审核范围
    reviewStart: [{ required: true,validator: validateFieldsReview, trigger: 'blur' }],//审核时间
    reviewPerson:[{ required: true, message: '请输入审核组长/审核员', trigger: 'blur' }], //审核组
    firstStarttime:[{ required: true, validator: validateFields,trigger: 'blur'  }],
    checkEndTime:[{ required: true, message: '请选择末次会议时间', trigger: 'blur' }],
    compilationId: [{ required: true, message: '请选择编制人', trigger: 'blur' }], //编制人id
    proofreadId: [{ required: true, message: '请选择校对人', trigger: 'blur' }], //校对人id
    checkId: [{ required: true, message: '请选择审核人', trigger: 'blur' }], //审核人id
    ratifyId: [{ required: true, message: '请选择批准人', trigger: 'blur' }], //批准人id
  },
  rules: {
    date: [{required: true, message: "", trigger: "blur"}],
    endTime: [{required: true, message: "", trigger: "blur"}],
    deptId: [{required: true, message: "", trigger: "blur"}],
    checkId: [{required: true, message: "", trigger: "blur"}],

  },
  isAdmin: false,
  companyList: [],
  yearList: [
    {
      value: 1,
      label: '2025'
    },
    {
      value: 2,
      label: '2024'
    },
    {
      value: 3,
      label: '2023'
    },
    {
      value: 4,
      label: '2022'
    },
    {
      value: 5,
      label: '2021'
    },
  ],
  peopleList: [],
  deptList: [],
})

onMounted(() => {

})
const openDialog = async (type, value,companyList) => {
  const userInfo = JSON.parse(Cookies.get('userInfo'))
  state.isAdmin = userInfo.userType === 0;
  state.form.companyName = userInfo.companyName
  state.form.companyId = userInfo.companyId
  if(state.isAdmin){
   state.companyList = companyList
    state.form.companyId = value.companyId
    state.form.companyName = value.companyName
  }
  await getDeptList()
  title.value = type === 'add' ? '新增' : type ==='edit' ? '编辑' : '查看' ;
  state.form.year = new Date().getFullYear().toString()
  if(type === 'edit' || type === 'review') {
    state.form = JSON.parse(JSON.stringify(value));
    checkTime.value = [state.form.reviewStart,state.form.reviewEnd]
    checkStartTime.value = [state.form.firstStarttime,state.form.firstEndtime]
    checkEndTime.value = [state.form.lastStarttime,state.form.lastEndtime]
    state.form.deptList = state.form.deptList.map(item => {
      return {
        ...item,
        checkId:item.checkId.split(',').map(Number)
      }
    })
    await nextTick(()=> {
      state.form.deptList.forEach(item => {


        state.deptList.forEach(i => {
          if(i.deptId == item.deptId){
            item.termNum = sortVersionNumbers(i.caluseVO1List?.map(x=>x.clauseNum)).join('、')
          }
        })
      })
    })
  }
  await getUserList()
  await  getPeopleList()

  dialogVisible.value = true;
}
const getPeopleList = async ()=> {
  if(state.isAdmin && !state.form.companyId && (state.form.companyId == 0 || state.form.companyId == null)){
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
  state.form.reviewStart = checkTime.value[0]
  state.form.reviewEnd = checkTime.value[1]
  state.form.firstStarttime = checkStartTime.value[0]
  state.form.firstEndtime = checkStartTime.value[1]
  state.form.lastStarttime = checkEndTime.value[0]
  state.form.lastEndtime = checkEndTime.value[1]

  const valid = await busRef.value.validate();
  if(!state.isAdmin){
    const userInfo = JSON.parse(Cookies.get('userInfo'))
    state.form.companyId = userInfo.companyId
  }
  if(state.form.deptList && state.form.deptList.length ==0){
    ElMessage.warning('请添加受审部门信息')
    return
  }
  state.form.deptList.forEach(item => {
    item.checkId = item.checkId.join(',')
  })
  if(valid){
    if(title.value === '新增'){
      const {id, ...data} = JSON.parse(JSON.stringify(state.form))
      try {
        const res = await addPlan(data)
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
      }catch (e) {
        state.form.deptList.forEach(item => {
          item.checkId = item.checkId.split(',').map(Number)
        })
      }

    }else if(title.value === '编辑'){
      const {...data} = JSON.parse(JSON.stringify(state.form))
      const res = await editPlan(data)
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
const delTable = (val) => {
  state.form.deptList = state.form.deptList.filter(item=> item.deptId != val.deptId)
}
const handleClose = () => {
  busRef.value.clearValidate();
  reset();
  dialogVisible.value = false;
  emit("getList")

}
const changeDept = (val) => {
  let termNum = ''
  state.deptList.forEach(item => {
    if(item.deptId == val.deptId){
      termNum = sortVersionNumbers(item.caluseVO1List?.map(i=>i.clauseNum)).join('、')
    }
  })
  state.form.deptList.forEach(item => {
    if(item.deptId == val.deptId){
      item.termNum = termNum
    }
  })

}
const sortVersionNumbers = (versions) => {
  return versions.sort((a, b) => {
    const partsA = a.split('.').map(Number);
    const partsB = b.split('.').map(Number);
    const maxLength = Math.max(partsA.length, partsB.length)
    for (let i = 0; i < maxLength; i++) {
      const numA = partsA[i] || 0
      const numB = partsB[i] || 0

      if (numA !== numB) {
        return numA - numB
      }
    }
    return 0
  });
}
const addTable = () => {
  state.form.deptList.push({})
}
const handleChangeNum = (value) => {
  if (!/^\d+$/.test(value)) { // 验证是否为数字
    ElMessage.warning('只能输入数字')
    state.form.year = '' // 重置选择，避免非法值被添加到options中
  } else if (!state.yearList.some(option => option.label === value)) { // 确保不是已存在的选项
    state.yearList.push({ value, label: value }); // 添加新选项（这里简单地将值和标签设为相同）
  }
}
const getDeptList = async () => {
  if(state.isAdmin && !state.form.companyId && (state.form.companyId == 0 || state.form.companyId == null)){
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
const selectValueCom = (val) => {
  state.form.compilationId= null
  state.form.proofreadId = null
  state.form.checkId = null
  state.form.ratifyId = null
  state.form.deptList.forEach(item => {
    item.checkId = []
  })
  getPeopleList()
  getUserList()
  getDeptList()
}
const reset = () => {
  state.form = {
    id: '',
    companyId: null,
    year: "2025", //年份
    auditPurpose: "", //审核目的
    reviewBasis: "", //审核依据
    reviewScope: "", //审核范围
    reviewStart: "",
    reviewEnd: "", //审核时间
    reviewPerson: "", //审核组
    firstStarttime: "", //首次审核开始时间
    firstEndtime: "", //首次审核结束时间
    lastStarttime: "", //末次审核开始时间
    lastEndtime: "", //末次审核结束时间
    compilationId: null, //编制人id
    proofreadId: null, //校对人id
    checkId: null, //审核人id
    ratifyId: null, //批准人id
    deptList: []

  }
  state.companyList = []
  state.peopleList = []
  checkTime.value = []
  checkStartTime.value = []
  checkEndTime.value = []
}
const getUserList = async ()=> {
  if(state.isAdmin && (state.form.companyId == 0 || state.form.companyId == null)){
    return
  }
  const res = await getPersonPage({companyId: state.form.companyId,pageNum: 1,pageSize: 999})
  if(res.code == 200){
    state.userList = res.data.list?res.data.list.map(item=>{
      const user = item.id
      const {id, ...data} = item
      return {
        ...data,
        userId: user
      }
    }):[]
    state.interUserList = state.userList
  }else{
    ElMessage.warning(res.message)
  }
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
