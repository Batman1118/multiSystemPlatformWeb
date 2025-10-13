<template>
  <div class="notice">
    <el-dialog
        v-model="dialogVisible"
        :title="title"
        width="1000px"
        :before-close="handleClose"
        :close-on-press-escape="false"
        :close-on-click-modal="false"
    >
      <el-form :model="state.form" size="default" ref="busRef" :rules="state.rules"  label-position="top" >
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
            <el-form-item label="绩效评价表名称:" prop="evaluateName" >
              <el-input style="margin-bottom: 15px" :disabled="title === '查看'" placeholder="绩效评价表名称" v-model="state.form.evaluateName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="表单编号:" prop="number" >
              <el-input style="margin-bottom: 15px" :disabled="title === '查看'" placeholder="表单编号" v-model="state.form.number"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="绩效监测及分析评价表：" prop="types" >
              <el-button
                  :disabled="title === '查看'"
                  type="primary"
                  @click="addContentTable"
                  style="margin-bottom: 10px;display: flex;align-items: flex-end"
              >新增</el-button>
              <div style="display: flex;width: 100%;">
                <el-table :data="state.form.types" :border="true" >
                  <el-table-column type="index" label="序号"  align="center"></el-table-column>
                  <el-table-column label="内部/外部" prop="type" align="center" width="100">
                    <template  #default="{row,$index}">
                      <el-form-item :prop="'types.' + '[' + $index + ']' + 'type'" :rules="state.rules.type">
                        <el-select v-model="row.type" placeholder="请选择" filterable clearable style="width: 100%" :disabled="title == '查看'">
                          <el-option
                              v-for="item in state.inOrOutList"
                              :key="item.id"
                              :label="item.name"
                              :value="item.id">
                          </el-option>
                        </el-select>
                      </el-form-item>
                    </template>
                  </el-table-column>
                  <el-table-column label="需交流的事项和内容" prop="content" align="center" >
                    <template #default="{row,$index}">
                      <div v-for="(i,index) in row.analyses" :key="index">
                        <el-form-item :prop="'types.' + '[' + $index + '].' +'analyses.' + '[' + index + ']' + '.content'" :rules="state.rules.content">
                          <el-input style="margin-top: 10px" :disabled="title === '查看'" type="textarea" :rows="4" v-model="i.content" placeholder="请输入"></el-input>
                        </el-form-item>
                      </div>
                    </template>
                  </el-table-column>
                  <el-table-column label="交流和监测目的" prop="purpose" align="center" width="140">
                    <template #default="{row,$index}">
                      <div v-for="(i,index) in row.analyses" :key="index">
                        <el-form-item :prop="'types.' + '[' + $index + '].' +'analyses.' + '[' + index + ']' + '.purpose'" :rules="state.rules.purpose">
                          <el-input style="margin-top: 10px" :disabled="title === '查看'" type="textarea" :rows="4" v-model="i.purpose" placeholder="请输入"></el-input>
                        </el-form-item>
                      </div>
                    </template>
                  </el-table-column>
                  <el-table-column label="交流监测时机" prop="opportunity" align="center" >
                    <template #default="{row,$index}">
                      <div v-for="(i,index) in row.analyses" :key="index">
                        <el-form-item :prop="'types.' + '[' + $index + '].' +'analyses.' + '[' + index + ']' + '.opportunity'" :rules="state.rules.opportunity">
                          <el-input style="margin-top: 10px" :disabled="title === '查看'" type="textarea" :rows="4" v-model="i.opportunity" placeholder="请输入"></el-input>
                        </el-form-item>
                      </div>
                    </template>
                  </el-table-column>
                  <el-table-column label="交流监测范围/对象" prop="scope" align="center" >
                    <template #default="{row,$index}">
                      <div v-for="(i,index) in row.analyses" :key="index">
                        <el-form-item :prop="'types.' + '[' + $index + '].' +'analyses.' + '[' + index + ']' + '.scope'" :rules="state.rules.scope">
                          <el-input style="margin-top: 10px" :disabled="title === '查看'" type="textarea" :rows="4" v-model="i.scope" placeholder="请输入"></el-input>
                        </el-form-item>
                      </div>
                    </template>
                  </el-table-column>
                  <el-table-column label="交流方式及取得绩效" prop="score" align="center" >
                    <template #default="{row,$index}">
                      <div v-for="(i,index) in row.analyses" :key="index">
                        <el-form-item :prop="'types.' + '[' + $index + '].' +'analyses.' + '[' + index + ']' + '.score'" :rules="state.rules.score">
                          <el-input style="margin-top: 10px" :disabled="title === '查看'" type="textarea" :rows="4" v-model="i.score" placeholder="请输入"></el-input>
                        </el-form-item>
                      </div>
                    </template>
                  </el-table-column>
                  <el-table-column label="责任部门" prop="deptId" align="center" >
                    <template #default="{row,$index}">
                      <div v-for="(i,index) in row.analyses" :key="index">
                        <el-form-item :prop="'types.' + '[' + $index + '].' +'analyses.' + '[' + index + ']' + '.deptId'" style="margin-bottom: 10px">
                          <el-select
                              clearable
                              :disabled="title === '查看'"
                              v-model="i.deptId"
                              placeholder="请选择部门"
                              class="select-same-as-textarea"
                              style="width: 240px;margin-top: 5px"
                          >
                            <el-option
                                v-for="item in state.deptList"
                                :key="item.deptId"
                                :label="item.deptName"
                                :value="item.deptId"
                            />
                          </el-select>
                        </el-form-item>
                      </div>
                    </template>
                  </el-table-column>
                  <el-table-column label="操作" align="center"  v-if="title !== '查看'" >
                    <template #default="scope">
                      <el-button link type="primary"  @click="addObject(scope.row,scope.$index)" >添加</el-button>
                      <el-button link type="danger"  @click="delContent(scope.row,scope.$index)" >删除</el-button>
                    </template>
                  </el-table-column>
                </el-table>

              </div>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="内容:" prop="content" >
              <el-input style="margin-bottom: 15px" :disabled="title === '查看'" type="textarea" :rows="10" placeholder="内容" v-model="state.form.content"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="编制:" prop="fictionId" >
              <el-select clearable v-model="state.form.fictionId" :disabled="title =='查看'" filterable  style="width: 240px">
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
            <el-form-item label="日期:" prop="fictionTime" >
              <el-date-picker
                  :disabled="title === '查看'"
                  v-model="state.form.fictionTime"
                  type="date"
                  placeholder="请选择日期"
                  value-format="YYYY-MM-DD"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="审批:" prop="checkId" >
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
          <el-col :span="12">
            <el-form-item label="日期:" prop="checkTime" >
              <el-date-picker
                  :disabled="title === '查看'"
                  v-model="state.form.checkTime"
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
import {onMounted, reactive, ref, toRefs} from 'vue'
import Cookies from "js-cookie";
import {getCompany} from "@/api/onlineEducation/company";
import {ElMessage} from "element-plus";
import {getUser} from "@/api/onlineEducation/user";
import {getDept, getObject, getObjectPage} from "@/api/qualityObjectives/object";
import {addTable, editTable, getTargetById} from "@/api/qualityObjectives/table";
import {addNeedEvaluate, editNeedEvaluate, getNeedEvaluateAll} from "@/api/need/need";
import {addEvaluation, editEvaluation} from "@/api/performanceAppraisal";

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
    evaluateName: "",
    number: "",
    fictionId: null,
    fictionTime: "",
    checkId: null,
    checkTime: "",
    content:
        '一、主要问题：\n' +
        '1、按GJB9001C-2017标准建立体系\t\n' +
        '2、提高人员质量意识\n' +
        '3、减少不合格品\n' +
        '4、提高维修人员能力\n' +
        '\n' +
        '二、主要绩效：\n' +
        '1、2023年内取得军标证书\n' +
        '2、提高人员质量意识，保证工作质量\n' +
        '3、通过质量管理，不断减少不合格品，减少内外部故障\n' +
        '4、通过技能培训，提高维修人员能力\n' +
        '\n' +
        '三、改进项目：\n' +
        '1、邀请资深老师对GJB9001C-2017标准进行培训，并建立、运行质量管理体系；\n' +
        '2、质量意识是体现在基层每一个员工身上，但更集中在组织的管理层的工作岗位中。 质量意识是自上而下的，上行下效才能齐头并进；因此要不断培训，告诉员工应该怎么做，更应该告诉自己应该如何做，以身做责来提高质量意识。\n' +
        '3、不合格品是生产的产品中不符合质量标准的产品，它包括废品、返修品和超差利用品三类产品。 加强不合格品管理，一方面能降低生产成本，提高企业的经济效益；另一方面，对保证产品质量，生产用户满意的产品。\n' +
        '4、通过技能培训不断提高员工技能，并提高职工对自身价值的认识，对工作目标有了更好的理解，为公司创造更大价值。\n',
    types:[
      {
        type: 2,
        analyses: [
          {
            content: "按GJB9001C-2017标准建立体系",
            purpose: "2023年内取得军标证书",
            opportunity: "取得证书后",
            scope: "顾客及用船部队",
            score: "面谈、走访，获得认可",
            deptId: null
          }
        ]
      },
      {
        type: 1,
        analyses: [

          {
            content: "不断提高人员质量意识",
            purpose: "提高人员质量意识，保证工作质量",
            opportunity: "每季度",
            scope: "全体员工",
            score: "培训",
            deptId: null
          },
          {
            content: "加强管理，减少不合格品",
            purpose: "通过质量管理，不断减少不合格品，减少内外部故障",
            opportunity: "每季度",
            scope: "生产操作岗",
            score: "培训、实操",
            deptId: null
          },
          {
            content: "提高维修人员能力",
            purpose: "通过技能培训，提高维修人员能力",
            opportunity: "每半年",
            scope: "生产操作岗",
            score: "培训、实操",
            deptId: null
          },

        ]
      },
    ]
  },
  rules: {
    companyId: [{ required: true, message: '请选择企业', trigger: 'blur' }],
    evaluateName: [{ required: true, message: '请输入绩效评价表名称', trigger: 'blur' }],
    number: [{ required: true, message: '请输入编号', trigger: 'blur' }],
    content: [{ required: true, message: '请输入内容', trigger: 'blur' }],
    fictionId: [{ required: true, message: '请选择编制人', trigger: 'blur' }],
    fictionTime: [{ required: true, message: '请选择编制日期', trigger: 'blur' }],
    checkId: [{ required: true, message: '请选择审核人', trigger: 'blur' }],
    checkTime: [{ required: true, message: '请选择审核人日期', trigger: 'blur' }],
    types: [{ required: true, message: '请填写绩效评价表', trigger: 'blur' }],
    purpose: [{ required: true, message: '', trigger: 'blur' }],
    opportunity: [{ required: true, message: '', trigger: 'blur' }],
    scope: [{ required: true, message: '', trigger: 'blur' }],
    score: [{ required: true, message: '', trigger: 'blur' }],

  },
  peopleList: [],
  isAdmin: false,
  companyList: [],
  needList: [],
  inOrOutList: [
    {
      id: 1,
      name: '内部'
    },
    {
      id: 2,
      name: '外部'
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
    state.form = JSON.parse(JSON.stringify(value));
    state.form.confirmId = Number(state.form.confirmId)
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
const onSubmit = async () => {
  const valid = await busRef.value.validate();
  if(valid){
    if(title.value === '新增'){
      console.log('sta',state.form)
      const {id, ...data} = JSON.parse(JSON.stringify(state.form))
      const res = await addEvaluation(data)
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
      const res = await editEvaluation(data)
      data.types.forEach(item => {
        item.evaluationId = state.form.id
      })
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
    evaluateName: "",
    number: "",
    fictionId: null,
    fictionTime: "",
    checkId: null,
    checkTime: "",
    content:
        '一、主要问题：\n' +
        '1、按GJB9001C-2017标准建立体系\t\n' +
        '2、提高人员质量意识\n' +
        '3、减少不合格品\n' +
        '4、提高维修人员能力\n' +
        '\n' +
        '二、主要绩效：\n' +
        '1、2023年内取得军标证书\n' +
        '2、提高人员质量意识，保证工作质量\n' +
        '3、通过质量管理，不断减少不合格品，减少内外部故障\n' +
        '4、通过技能培训，提高维修人员能力\n' +
        '\n' +
        '三、改进项目：\n' +
        '1、邀请资深老师对GJB9001C-2017标准进行培训，并建立、运行质量管理体系；\n' +
        '2、质量意识是体现在基层每一个员工身上，但更集中在组织的管理层的工作岗位中。 质量意识是自上而下的，上行下效才能齐头并进；因此要不断培训，告诉员工应该怎么做，更应该告诉自己应该如何做，以身做责来提高质量意识。\n' +
        '3、不合格品是生产的产品中不符合质量标准的产品，它包括废品、返修品和超差利用品三类产品。 加强不合格品管理，一方面能降低生产成本，提高企业的经济效益；另一方面，对保证产品质量，生产用户满意的产品。\n' +
        '4、通过技能培训不断提高员工技能，并提高职工对自身价值的认识，对工作目标有了更好的理解，为公司创造更大价值。\n',
    types:[
      {
        type: 2,
        analyses: [
          {
            content: "按GJB9001C-2017标准建立体系",
            purpose: "2023年内取得军标证书",
            opportunity: "取得证书后",
            scope: "顾客及用船部队",
            score: "面谈、走访，获得认可",
            deptId: null
          }
        ]
      },
      {
        type: 1,
        analyses: [

          {
            content: "不断提高人员质量意识",
            purpose: "提高人员质量意识，保证工作质量",
            opportunity: "每季度",
            scope: "全体员工",
            score: "培训",
            deptId: null
          },
          {
            content: "加强管理，减少不合格品",
            purpose: "通过质量管理，不断减少不合格品，减少内外部故障",
            opportunity: "每季度",
            scope: "生产操作岗",
            score: "培训、实操",
            deptId: null
          },
          {
            content: "提高维修人员能力",
            purpose: "通过技能培训，提高维修人员能力",
            opportunity: "每半年",
            scope: "生产操作岗",
            score: "培训、实操",
            deptId: null
          },

        ]
      },
    ]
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
const addContentTable = () => {
  state.form.types.push({analyses: [{}]})
}
const addObject = (val,itemIndex) => {
  state.form.types.forEach((item,index) => {
    if(index == itemIndex){
      item.analyses.push({})
    }
  })
}
const delContent = (val,itemIndex) => {
  state.form.types.forEach((item,index) => {
    if(index == itemIndex){
      if(item.analyses.length == 1){
        state.form.types.splice(index,1)
      }else {
        item.analyses.pop()
      }
    }
  })
}


const selectValueCom = (val) => {
  state.form.fictionId = null
  state.form.checkId = null
  state.form.types.forEach(item => {
    item.analyses.forEach(i =>{
      i.deptId = null
    })
  })
  state.companyList.forEach(item => {
    if(item.name === val){
      state.form.companyId = item.id
    }
  })
  getDeptList()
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
  /* 同步高度 */
  ::v-deep .select-same-as-textarea {
    height: 90px;
  }

  /* 确保选择器内部区域高度匹配 */
  ::v-deep .select-same-as-textarea .el-input__inner {
    height: 90px;
    line-height: 1.5; /* 保持文字垂直居中 */
    padding-top: 8px; /* 调整文字位置 */
  }

}
</style>
