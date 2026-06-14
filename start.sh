#!/bin/sh
java -version

authlib=`ls | grep "^authlib-injector\-.*\.jar$" | head -n1`
yggdrasil="https://skin.blackyin.xyz/api/yggdrasil"

start_server() {
  appname=`ls | grep "^forge.*\.jar$" | grep -v "installer" | head -n1`
  echo "Starting Server $appname, with $authlib=$yggdrasil..."
  java -javaagent:$authlib=$yggdrasil -server -Dlog4j2.formatMsgNoLookups=true -XX:+UseG1GC -XX:+UnlockExperimentalVMOptions -Xmx12G -Xms8G -jar $appname nogui
}

install_server() {
  appname=$(ls | grep -E "^(forge|neoforge)-.*installer.*\.jar$" | head -n1)
  echo "Installing Server $appname..."
  java -jar "$appname" --installServer
}

#install_server
#start_server
java -javaagent:$authlib=$yggdrasil -server -Dvelocity.linux-recast-enabled=true -XX:+UseG1GC -XX:+UnlockExperimentalVMOptions -Xmx14G -Xms8G @libraries/net/minecraftforge/forge/1.20.1-47.4.12/unix_args.txt "$@"

