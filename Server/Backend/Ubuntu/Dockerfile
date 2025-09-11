# docker/ubuntu/Dockerfile 
FROM ubuntu:22.04 
 
ENV DEBIAN_FRONTEND=noninteractive 
 
ARG USERNAME=ubuntu 
ARG PASSWORD=ubuntu 
 
RUN apt-get update && \ 
    apt-get -y dist-upgrade && \ 
    apt-get install -y --no-install-recommends \ 
        ca-certificates sudo openssh-server vim curl wget git \ 
        net-tools iproute2 && \ 
    rm -rf /var/lib/apt/lists/* 
 
# Create user with sudo 
RUN useradd -m -s /bin/bash "$USERNAME" && echo "$USERNAME:$PASSWORD" | chpasswd && \ 
    usermod -aG sudo "$USERNAME" && \ 
    echo "$USERNAME ALL=(ALL) NOPASSWD:ALL" > /etc/sudoers.d/$USERNAME && chmod 0440 
/etc/sudoers.d/$USERNAME 
 
# SSH setup 
RUN mkdir -p /var/run/sshd && \ 
    sed -i 's/#PasswordAuthentication yes/PasswordAuthentication yes/' /etc/ssh/sshd_config && \ 
    sed -i 's/UsePAM yes/UsePAM no/' /etc/ssh/sshd_config 
 
EXPOSE 22 
 
# Optional place to copy your app files 
# COPY ./backend /srv/app 
# WORKDIR /srv/app 
 
CMD ["/usr/sbin/sshd","-D","-e"]