/* 1 Creating and clone
 git init = initialize new repo
git clone <url> = clone repo from github

 2 Basic Snapshotting
 git status = check repo status
 git add <file> = storage file 
  git add . = storage all changes
 git reset <file> = unstage file 
 git commit -m "msg" = commit changes 
 git commit -am "msg" = add and commit tacked file 

 3 . Branching and merging 
 git branch = list branches 
 git branch <name> = create branch 
 git checkout <name> = switch branch 
 git checkout -b <name> =create and switch branch 
 git merge <name> = merge branch into current 
 git branch -d <name> = delete branch 

 4. Remote Repositories
 git remote -v = view remotes
 git remote add origin <url> = Add remote 
 git push -u origin <branch> = push first time 
 git push = push changes 
 git pull = fetch + merge from remote 
 git fetch = fetch changes (no merge) 

 5. Undoing chnages
 git remote <file> = discard changes 
 git reset -soft head -1 = undo last commit 
 git reset --hard head -1 = undo last commit (delete changes)
 git revert<commit> = revert a commit 

 6. github branch = ahead and behind 
 master/main branch 
 master/main branch se hi humari branches ko pta lagta ha ki other branches{ahead ya behind}  
 after commit we have to pull in other branch and then merge it with master/main branch 
 for example if we have 3 branches like:-
 1. backend : if we are writing code here and we push that code so the process is =
                  1. git checkout backend
                  2. git status
                  3. git add . 
                  4. git commit -m "update"
                  5. git push origin backend
                  6. git pull origin backend
 2. frontend : now here 
          1.git checkout frontend
          2. git pull origin backend
          3. git merge master
          4. git push origin frontend

3. master : 1. git checkout master
          2. git merge backend
          3. git push origin master