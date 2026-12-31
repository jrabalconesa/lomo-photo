// Historial de parámetros, nunca almacena ni copia imágenes.
const cloneState = value => JSON.parse(JSON.stringify(value));
class ParameterHistory {
  constructor(initial, limit=120){ this.limit=limit; this.entries=[{state:cloneState(initial),label:'Inicio'}]; this.index=0; this.branches=[]; this.versions=[]; this.group=null; }
  current(){return cloneState(this.entries[this.index].state)}
  commit(state,label='Ajuste',group=null){
    if(JSON.stringify(state)===JSON.stringify(this.entries[this.index].state))return false;
    const entry={state:cloneState(state),label};
    if(this.index<this.entries.length-1){
      this.branches.push({label:this.entries.at(-1).label,entries:cloneState(this.entries),index:this.entries.length-1});
      if(this.branches.length>12)this.branches.shift();
      this.entries=this.entries.slice(0,this.index+1);
    }
    if(group&&this.group===group&&this.index>0){this.entries[this.index]=entry;}
    else{this.entries.push(entry);this.index++;if(this.entries.length>this.limit){this.entries.shift();this.index--;}}
    this.group=group;return true;
  }
  endGroup(){this.group=null}
  go(index){this.endGroup();if(Number.isInteger(index)&&index>=0&&index<this.entries.length)this.index=index;return this.current()}
  undo(){return this.go(this.index-1)}
  redo(){return this.go(this.index+1)}
  restoreBranch(i){
    const b=this.branches[i];if(!b)return this.current();
    this.branches.splice(i,1);
    this.branches.push({label:this.entries.at(-1).label,entries:cloneState(this.entries),index:this.index});
    this.entries=cloneState(b.entries);this.index=b.index;this.endGroup();return this.current()
  }
  serialize(){return cloneState({version:1,entries:this.entries,index:this.index,branches:this.branches,versions:this.versions})}
}
