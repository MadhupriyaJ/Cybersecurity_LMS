# docker/kali/Dockerfile 
FROM kalilinux/kali-rolling 
 
# Avoid tzdata prompts 
ENV DEBIAN_FRONTEND=noninteractive 
 
# Optional: pass your username & password at build time 
ARG USERNAME=kali 
ARG PASSWORD=kali 
 
# Update + core packages + headless kali tools + openssh-server 
RUN apt-get update && \ 
    apt-get -y dist-upgrade && \ 
    apt-get install -y --no-install-recommends \ 
        ca-certificates sudo vim curl wget git \ 
        openssh-server net-tools iproute2 \ 
        # kali meta for common CLI tools (nmap, hydra, wfuzz, sqlmap, etc.) 
        kali-linux-headless && \ 
    rm -rf /var/lib/apt/lists/* 
 
# Create non-root user with sudo (no password prompt for sudo by default) 
RUN useradd -m -s /bin/bash "$USERNAME" && echo "$USERNAME:$PASSWORD" | chpasswd && \
    usermod -aG sudo "$USERNAME" && \
    echo "$USERNAME ALL=(ALL) NOPASSWD:ALL" > /etc/sudoers.d/$USERNAME && \
    chmod 0440 /etc/sudoers.d/$USERNAME

# SSH setup 
RUN mkdir -p /var/run/sshd && \ 
    sed -i 's/#PasswordAuthentication yes/PasswordAuthentication yes/' /etc/ssh/sshd_config && \ 
    sed -i 's/UsePAM yes/UsePAM no/' /etc/ssh/sshd_config 
 
# Expose SSH 
EXPOSE 22 
 
# Default to the non-root user (comment this if you prefer root) 
USER $USERNAME 
WORKDIR /home/$USERNAME 
 
# Switch to root only to launch sshd at container start 
USER root 
CMD ["/usr/sbin/sshd","-D","-e"] 
 
 